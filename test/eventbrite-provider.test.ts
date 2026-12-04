/* Copyright © 2021 Seneca Project Contributors, MIT License. */


// https://www.eventbrite.com/manage/events/230866526997/details

import assert from 'node:assert/strict'
import { describe, test, before, after, mock } from 'node:test'

import crypto from 'crypto'

import { perform_tasks } from '../src/utils'
import { Context, DelTask, SetTask, Task } from '../src/types'
import { ents_tests } from './ents-tests'

// Import the mock of the Eventbrite API, which also points the eventbrite
// SDK at it, before the plugin.
import { mockApi, mockClients, MOCK_TOKEN } from './mock-server'

const Seneca = require('seneca')
const SenecaMsgTest = require('seneca-msg-test')
const EventbriteProviderMessages = require('./eventbrite-provider.messages').default

// The plugin module sets module.exports to the plugin function.
const EventbriteProvider = require('../src/eventbrite-provider')

before(() => mockApi.listen())
after(() => mockApi.close())

// Separate entities details by their command type
const loads: any = {}
const saves: any = {}

Object.keys(ents_tests).forEach(ent_name => {
  const actions = ents_tests[ent_name]
  
  Object.keys(actions).forEach(action_name => {
    if(action_name === 'load') {
      loads[ent_name] = actions
    }
    if(action_name === 'save') {
      saves[ent_name] = actions
    }
  })
})

describe('eventbrite-provider', () => {

  let providerOptions = {
    provider: {
      eventbrite: {
        keys: {
          api: {
            value: MOCK_TOKEN
          }
        }
      }
    }
  }

  test('happy', async () => {
    const seneca = Seneca({ legacy: false })
      .test()
      .use('@seneca/provider', providerOptions)
      .use(EventbriteProvider)
    await seneca.ready()
    await seneca.close()
  })

  test('messages', async () => {
    const seneca = Seneca({ legacy: false })
      .test()
      .use('@seneca/provider', providerOptions)
      .use(EventbriteProvider)
    await (SenecaMsgTest(seneca, EventbriteProviderMessages)())
    await seneca.close()
  })

  describe("entities-load", () => {
    Object.keys(loads).forEach(ent_name => {
      let test_data = loads[ent_name]
  
      test(`load-${ent_name}` , async () => {
        const seneca = await makeSeneca()

        const load_test_data = test_data.load
        let res_data = await seneca.entity("provider/eventbrite/" + ent_name).load$(load_test_data.args)
  
        assert.equal(res_data.entity$, "provider/eventbrite/" + ent_name)

        const expectations = load_test_data.expectations
  
        if(expectations) {
          check_expectations(expectations, res_data)
        } else {
          assert.notEqual(res_data.id, undefined)
        }

        assert.deepEqual(mockApi.calls.map((c) => c.method), ['GET'])

        await seneca.close()
      })
    })
  })

  describe("entities-save", () => {
    Object.keys(saves).forEach(ent_name => {
      let test_data = saves[ent_name]
  
      test(`save-${ent_name}` , async () => {
        const seneca = await makeSeneca()
  
        const load_test_data = loads[ent_name].load
        const save_test_data = test_data.save
  
        let entity = await seneca.entity("provider/eventbrite/" + ent_name).load$(load_test_data.args)
  
        assert.equal(entity.entity$, "provider/eventbrite/" + ent_name)
  
        // Apply changes and save
        const changes = save_test_data.changes
        Object.keys(changes).forEach(change => {
          entity[change] = changes[change]
        })

        // The loaded entity is in promise mode, so save$ resolves with the
        // saved entity once the POST is done.
        entity = await entity.save$(save_test_data.args)
  
        // Assertions
        const expectations = save_test_data.expectations
        expectations
          ? check_expectations(expectations, entity)
          : assert.notEqual(entity.id, undefined) // check for a ID when no expectations were set

        // The save reached the mock as a POST with a JSON body.
        assert.deepEqual(mockApi.calls.map((c) => c.method), ['GET', 'POST'])
        assert.notEqual(mockApi.calls[1].body, undefined)

        await seneca.close()
      })
    })

    test('save-callback', async () => {
      const seneca = await makeSeneca()

      const entity = await seneca.entity('provider/eventbrite/venue')
        .load$(loads['venue'].load.args)
      entity.name = 'callback'

      // A callback to save$ still gets the saved entity.
      const saved: any = await new Promise((resolve, reject) =>
        entity.save$((err: any, out: any) => err ? reject(err) : resolve(out)))

      assert.equal(saved.entity$, 'provider/eventbrite/venue')
      assert.notEqual(saved.id, undefined)
      assert.deepEqual(mockApi.calls.map((c) => c.method), ['GET', 'POST'])

      await seneca.close()
    })

    test('save-error', async () => {
      const seneca = await makeSeneca()

      const entity = await seneca.entity('provider/eventbrite/event')
        .load$(loads['event'].load.args)

      // The mock API has no route for this path, so the POST fails.
      entity.event_id = 'no/such-event'

      // The plugin logs the API error; keep the test output clean.
      const log = mock.method(console, 'log', () => {})
      try {
        await assert.rejects(entity.save$(), { message: /NOT_FOUND/ })
      } finally {
        log.mock.restore()
      }

      assert.deepEqual(mockApi.calls.map((c) => c.method), ['GET', 'POST'])

      await seneca.close()
    })
  })

  describe('del', () => {
    test('can-del-attribute-from-target', () => {
      const tasks: DelTask[] = [
        { on: 'outent', del: 'name' },
        { on: 'req', del: 'attr_number' },
        { on: 'query', del: 'name' },
        { on: 'inent', del: 'attr' },
        { on: 'res', del: 'bar' },
      ]

      const context: Context = {
        query: {
          name: crypto.randomBytes(10).toString('hex'),
          bar: 'bar'
        },
        outent: {
          name: 'baz'
        },
        inent: {
          attr: 5
        },
        req: {
          attr_number: 2
        },
        res: {
          bar: 'bar'
        }
      }

      perform_tasks(tasks, context)

      assert.equal(context.outent.name, undefined)
      assert.equal(context.req.attr_number, undefined)
      assert.equal(context.query.name, undefined)
      assert.equal(context.inent.attr, undefined)
      assert.equal(context.res.bar, undefined)

      assert.notEqual(context.query.bar, undefined)

    })
  })

  describe('set', () => {
    test('can-set-attribute-to-target', () => {
      const tasks: SetTask[] = [
        { on: 'outent', field: 'full_name', set: { query: 'name' } },
        { on: 'req', field: 'number', set: { inent: 'attr_number' } },
        { on: 'query', field: 'foo', set: { res: 'bar' } },
      ]
  
      const context: Context = {
        query: {
          name: crypto.randomBytes(10).toString('hex'),
          foo: 'foo'
        },
        outent: {},
        inent: {
          attr_number: 5
        },
        req: {
          number: 2
        },
        res: {
          bar: 'bar'
        }
      }
  
      perform_tasks(tasks, context)
  
      assert.ok('full_name' in context.outent)
      assert.equal(context.outent.full_name, context.query.name)
  
      assert.ok('number' in context.req)
      assert.equal(context.req.number, context.inent.attr_number)
      
      assert.ok('foo' in context.query)
      assert.equal(context.query.foo, context.res.bar)
    })
  
    test('throws-error-for-invalid-task', () => {
      const tasks = [
        { on: 'outent', field: 'full_name', foo: { query: 'name' } },
      ]
  
      const context: Context = {
        query: {
          name: crypto.randomBytes(10).toString('hex'),
        },
        outent: {},
      }
  
      try {
        perform_tasks(tasks as Task[], context);
      } catch (e: any) {
        assert.equal(e.message, "unable to find task of type foo");
      }    
    })
  
    test('throws-error-for-a-missing-source-obj', () => {
      const tasks = [
        { on: 'outent', field: 'full_name', set: {} },
      ]
  
      const context: Context = {
        query: {
          name: crypto.randomBytes(10).toString('hex'),
        },
        outent: {},
      }
  
      try {
        perform_tasks(tasks as Task[], context);
      } catch (e: any) {
        assert.equal(e.message, "A source object is required when setting a target");
      }    
    })
  })

  async function makeSeneca() {
    const seneca = Seneca({ legacy: false })
      .test()
      .use('@seneca/entity')
      .use('@seneca/provider', providerOptions)
      .use(EventbriteProvider)

    const clientCount = mockClients.length
    await seneca.ready()

    // Fail here rather than send a request to Eventbrite if the plugin ever
    // builds its client some other way.
    if (clientCount + 1 !== mockClients.length) {
      throw new Error('eventbrite SDK: cannot point the client at the mock API')
    }

    mockApi.calls.length = 0
    return seneca
  }

  function check_expectations(expectations: any, against: any) {
    for(const [field, field_assertions] of Object.entries(expectations)) {
      for( const [assertion, data] of Object.entries(field_assertions as any)) {
        switch (assertion) {
          case 'sameAs':
            assert.equal(against[field], data)
            break
          case 'toMatchObject':
            match_object(against[field], data)
            break
        }
      }
    }
  }

  // As toMatchObject of jest: actual has each property of expected, with an
  // equal value, recursively. Other properties of actual are ignored.
  function match_object(actual: any, expected: any) {
    assert.deepEqual(pick(actual, expected), expected)
  }

  function pick(actual: any, expected: any): any {
    if (null == actual || 'object' !== typeof actual ||
        null == expected || 'object' !== typeof expected ||
        Array.isArray(expected)) {
      return actual
    }
    const out: any = {}
    for (const key of Object.keys(expected)) {
      out[key] = pick(actual[key], expected[key])
    }
    return out
  }

})

