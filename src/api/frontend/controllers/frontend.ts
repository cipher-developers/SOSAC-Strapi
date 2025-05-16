"use strict";
const fs = require('fs');
const path = require('path');


module.exports = ({ strapi }) => ({
  async hello(ctx) {
        console.log("this route is called");
    
    try {
      const filePath = path.join("D:/Work/Lubaan Roots/BackEnd/dist/src/extensions/documentation/documentation/1.0.0/full_documentation.json"
      );
      console.log(filePath);
      

      const fileContent = fs.readFileSync(filePath, 'utf-8');
      console.log(fileContent);
      

      ctx.set('Content-Type', 'application/json');
      ctx.send(fileContent);
    //   ctx.send("hello");
    } catch (err) {
        console.log(err);
        
      ctx.throw(500, 'Could not read the JSON file');
    }
  },
});