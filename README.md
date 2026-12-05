![Seneca](http://senecajs.org/files/assets/seneca-logo.png)
> A [Seneca.js](http://senecajs.org) plugin

# @seneca/eventbrite-provider

[![npm version](https://img.shields.io/npm/v/@seneca/eventbrite-provider.svg)](https://npmjs.com/package/@seneca/eventbrite-provider)
[![build](https://github.com/senecajs/seneca-eventbrite-provider/actions/workflows/build.yml/badge.svg)](https://github.com/senecajs/seneca-eventbrite-provider/actions/workflows/build.yml)
[![Known Vulnerabilities](https://snyk.io/test/github/senecajs/seneca-eventbrite-provider/badge.svg)](https://snyk.io/test/github/senecajs/seneca-eventbrite-provider)
[![Coverage Status](https://coveralls.io/repos/github/senecajs/seneca-eventbrite-provider/badge.svg?branch=main)](https://coveralls.io/github/senecajs/seneca-eventbrite-provider?branch=main)
[![DeepScan grade](https://deepscan.io/api/teams/5016/projects/19458/branches/505693/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=5016&pid=19458&bid=505693)
[![Maintainability](https://api.codeclimate.com/v1/badges/562abed571a4f6412c3a/maintainability)](https://codeclimate.com/github/senecajs/seneca-eventbrite-provider/maintainability)

| ![Voxgig](https://www.voxgig.com/res/img/vgt01r.png) | This open source module is sponsored and supported by [Voxgig](https://www.voxgig.com). |
|---|---|

## Install

Requires Seneca 4 and Node.js 24 or later.

```sh
npm install seneca@^4 @seneca/entity @seneca/provider @seneca/eventbrite-provider
```

## Quick Example

```js
const seneca = require('seneca')()
  .use('@seneca/entity')
  .use('@seneca/provider', {
    provider: {
      eventbrite: {
        keys: {
          // Get the Eventbrite private token separately, from a vault or
          // an environment variable.
          api: { value: process.env.EVENTBRITE_TOKEN },
        },
      },
    },
  })
  .use('@seneca/eventbrite-provider')

await seneca.ready()

const event = await seneca
  .entity('provider/eventbrite/event')
  .load$({ event_id: '<eventbrite-event-id>' })
```

## More Examples

See [test/](test/) for more usage examples.

## Motivation

A [Seneca.js](http://senecajs.org) plugin.

## Support

If you're using this module and need help, you can:

- Post a [github issue](https://github.com/senecajs/seneca-eventbrite-provider/issues)
- Tweet to [@senecajs](http://twitter.com/senecajs)
- Ask on the [Gitter](https://gitter.im/senecajs/seneca)

## API

### Options

*None.*


<!--END:options-->

<!--START:action-list-->

### Action Patterns

* ["role":"entity","base":"eventbrite","cmd":"load","name":"attendee","zone":"provider"](#-roleentitybaseeventbritecmdloadnameattendeezoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"attendee_report","zone":"provider"](#-roleentitybaseeventbritecmdloadnameattendee_reportzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"category","zone":"provider"](#-roleentitybaseeventbritecmdloadnamecategoryzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"discount","zone":"provider"](#-roleentitybaseeventbritecmdloadnamediscountzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"display_settings","zone":"provider"](#-roleentitybaseeventbritecmdloadnamedisplay_settingszoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"event","zone":"provider"](#-roleentitybaseeventbritecmdloadnameeventzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"event_capacity","zone":"provider"](#-roleentitybaseeventbritecmdloadnameevent_capacityzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"event_series","zone":"provider"](#-roleentitybaseeventbritecmdloadnameevent_serieszoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"event_team","zone":"provider"](#-roleentitybaseeventbritecmdloadnameevent_teamzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"format","zone":"provider"](#-roleentitybaseeventbritecmdloadnameformatzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"inventory_tier","zone":"provider"](#-roleentitybaseeventbritecmdloadnameinventory_tierzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"media","zone":"provider"](#-roleentitybaseeventbritecmdloadnamemediazoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"order","zone":"provider"](#-roleentitybaseeventbritecmdloadnameorderzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"published_structured_content","zone":"provider"](#-roleentitybaseeventbritecmdloadnamepublished_structured_contentzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"sales_report","zone":"provider"](#-roleentitybaseeventbritecmdloadnamesales_reportzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"text_overrides","zone":"provider"](#-roleentitybaseeventbritecmdloadnametext_overrideszoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"ticket_buyer_settings","zone":"provider"](#-roleentitybaseeventbritecmdloadnameticket_buyer_settingszoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"ticket_class","zone":"provider"](#-roleentitybaseeventbritecmdloadnameticket_classzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"ticket_group","zone":"provider"](#-roleentitybaseeventbritecmdloadnameticket_groupzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"user","zone":"provider"](#-roleentitybaseeventbritecmdloadnameuserzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"venue","zone":"provider"](#-roleentitybaseeventbritecmdloadnamevenuezoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"load","name":"working_structured_content","zone":"provider"](#-roleentitybaseeventbritecmdloadnameworking_structured_contentzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"attendee","zone":"provider"](#-roleentitybaseeventbritecmdsavenameattendeezoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"attendee_report","zone":"provider"](#-roleentitybaseeventbritecmdsavenameattendee_reportzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"category","zone":"provider"](#-roleentitybaseeventbritecmdsavenamecategoryzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"discount","zone":"provider"](#-roleentitybaseeventbritecmdsavenamediscountzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"display_settings","zone":"provider"](#-roleentitybaseeventbritecmdsavenamedisplay_settingszoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"event","zone":"provider"](#-roleentitybaseeventbritecmdsavenameeventzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"event_capacity","zone":"provider"](#-roleentitybaseeventbritecmdsavenameevent_capacityzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"event_series","zone":"provider"](#-roleentitybaseeventbritecmdsavenameevent_serieszoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"event_team","zone":"provider"](#-roleentitybaseeventbritecmdsavenameevent_teamzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"format","zone":"provider"](#-roleentitybaseeventbritecmdsavenameformatzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"inventory_tier","zone":"provider"](#-roleentitybaseeventbritecmdsavenameinventory_tierzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"media","zone":"provider"](#-roleentitybaseeventbritecmdsavenamemediazoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"order","zone":"provider"](#-roleentitybaseeventbritecmdsavenameorderzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"published_structured_content","zone":"provider"](#-roleentitybaseeventbritecmdsavenamepublished_structured_contentzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"sales_report","zone":"provider"](#-roleentitybaseeventbritecmdsavenamesales_reportzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"text_overrides","zone":"provider"](#-roleentitybaseeventbritecmdsavenametext_overrideszoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"ticket_buyer_settings","zone":"provider"](#-roleentitybaseeventbritecmdsavenameticket_buyer_settingszoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"ticket_class","zone":"provider"](#-roleentitybaseeventbritecmdsavenameticket_classzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"ticket_group","zone":"provider"](#-roleentitybaseeventbritecmdsavenameticket_groupzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"user","zone":"provider"](#-roleentitybaseeventbritecmdsavenameuserzoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"venue","zone":"provider"](#-roleentitybaseeventbritecmdsavenamevenuezoneprovider-)
* ["role":"entity","base":"eventbrite","cmd":"save","name":"working_structured_content","zone":"provider"](#-roleentitybaseeventbritecmdsavenameworking_structured_contentzoneprovider-)


<!--END:action-list-->

<!--START:action-desc-->

### Action Descriptions

### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"attendee","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"attendee_report","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"category","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"discount","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"display_settings","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"event","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"event_capacity","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"event_series","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"event_team","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"format","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"inventory_tier","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"media","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"order","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"published_structured_content","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"sales_report","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"text_overrides","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"ticket_buyer_settings","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"ticket_class","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"ticket_group","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"user","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"venue","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"load","name":"working_structured_content","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"attendee","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"attendee_report","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"category","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"discount","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"display_settings","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"event","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"event_capacity","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"event_series","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"event_team","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"format","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"inventory_tier","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"media","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"order","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"published_structured_content","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"sales_report","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"text_overrides","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"ticket_buyer_settings","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"ticket_class","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"ticket_group","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"user","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"venue","zone":"provider"` &raquo;

No description provided.



----------
### &laquo; `"role":"entity","base":"eventbrite","cmd":"save","name":"working_structured_content","zone":"provider"` &raquo;

No description provided.



----------


<!--END:action-desc-->

## Contributing

The [Senecajs org](https://github.com/senecajs/) encourages open participation. If you feel you can help in any way, be it with documentation, examples, extra testing, or new features please get in touch.

### Running tests

```sh
npm run test
```

The tests run on the Node.js test runner (`node:test`) with
`node:assert/strict`, on Node.js 24 or later (`.nvmrc` selects 24).
`npm test` first compiles them, with `src`, into `dist-test/` with `tsc`.

## Background

Part of the [Senecajs org](https://github.com/senecajs/).
