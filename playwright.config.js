// @ts-check
const {devices}=require('@playwright/test');


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const defineConfig=({
  testDir:'./tests',
  timeout:30*1000,
  expect:{
    timeout:5000,
  },
  reporter:'html',

  use:{
    browserName:'chromium',
    headless:false,
  }

});
module.exports=defineConfig;

