const express=require("express");
const app=express();
const userRouters=require("./routes/userRoutes")
app.use(express.json());
app.use("/users", userRouters);


const port=3000;
app.listen(port, () => {
  console.log(`Our server is running on port ${port}`);
});
