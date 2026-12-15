const {defineConfig}=require('@playwright/test');
const port=process.env.FORMA_TEST_PORT||3100;
module.exports=defineConfig({testDir:'./browser-tests',timeout:45000,use:{baseURL:'http://127.0.0.1:'+port,viewport:{width:1280,height:900}},webServer:{command:'node preview-server.cjs',url:'http://127.0.0.1:'+port,env:{PORT:String(port)},reuseExistingServer:!process.env.CI},reporter:'list'});
