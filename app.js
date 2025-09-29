// if(process.env.NODE_ENV != "production"){
//     require('dotenv').config();
// }
// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const path= require("path");
// const methodOverride = require("method-override");
// const ejsMate= require("ejs-mate");
// const ExpressError = require("./utils/ExpressError.js");
// const session = require("express-session");
// const MongoStore = require('connect-mongo');
// const flash = require("connect-flash");
// const passport = require("passport");
// const LocalStrategy = require("passport-local");
// const { isLoggedIn } = require("./middleware.js");
// const User = require("./models/user.js");

// const listingRouter = require("./routes/listing.js");
// const reviewRouter = require("./routes/review.js");
// const userRouter = require("./routes/user.js");
// const { error } = require('console');

// // const dburl = ""+process.env.ATLASDB_URL+"";
// // console.log(dburl)

// main()
//   .then(() => {
//     console.log("connected to DB");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// async function main() {
//   await mongoose.connect("mongodb+srv://bikasharif:FvGIPXrZWGDPGbFi@cluster0.ecqtqlc.mongodb.net/wanderlust");
// }
// app.set("view engine","ejs");
// app.set("views",path.join(__dirname,"views"));
// app.use(express.urlencoded({extended:true}));
// app.use(methodOverride("_method"));
// app.engine('ejs', ejsMate);

// app.set("view engine", "ejs");
// app.use(express.static(path.join(__dirname,"/public")));

// // const store = MongoStore.create({
// //     mongoUrl:dburl,
// //     crypto:{
// //         secret:process.env.SECRET,

// //     },
// //     touchAfter:24*3600,
// // });

// // store.on("error",(err)=>{
// //     console.log("ERROR IN MONGO STORE SESSION", err);
// // })

// // const sessionOptions = {
// //     store,
// //     secret: process.env.SECRET,
// //     resave: false,
// //     saveUninitialized: true,
// //     cookie: {
// //         expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), 
// //         maxAge: 7 * 24 * 60 * 60 * 1000,
// //         httpOnly:true,
// //     },
// // };



 

// // app.use(session(sessionOptions));
// // app.use(flash());

// app.use(passport.initialize());
// app.use(passport.session());
// passport.use(new LocalStrategy(User.authenticate()));
// passport.serializeUser(User.serializeUser());
// passport.deserializeUser(User.deserializeUser());

// app.use((req,res,next)=>{
//     res.locals.success= req.flash("success");
//     res.locals.error= req.flash("error");
//     res.locals.currUser = req.user;
//    next();
// });


//    app.use("/listings",listingRouter);
//    app.use("/listings/:id/reviews",reviewRouter);
//    app.use("/",userRouter);

// app.all("*",(req,res,next)=>{
//     next(new ExpressError(404 , "page not found"));
// });

// app.use((err,req,res,next)=>{
//     let{statuscode = 500 , message = "something went wronge!"} = err;
   
//     res.status(statuscode).render("error.ejs",{message});
// });


// app.listen(8080,()=>{
//     console.log("server is running on port 8080");
// }); 
if (process.env.NODE_ENV != "production") {
    require('dotenv').config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");

const User = require("./models/user.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

// ✅ Use your MongoDB URL and secret from .env
const dbUrl = process.env.ATLASDB_URL || "mongodb://localhost:27017/wanderlust";
const secret = process.env.SECRET || "defaultsecret";

// ✅ Connect to MongoDB
main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}

// ✅ View engine setup
app.engine('ejs', ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ✅ Middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));

// ✅ Session store
const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret: secret,
  },
  touchAfter: 24 * 3600,
});

store.on("error", (err) => {
  console.log("ERROR IN MONGO STORE SESSION", err);
});

const sessionOptions = {
  store,
  secret,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

app.use(session(sessionOptions));
app.use(flash());

// ✅ Passport.js setup
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// ✅ Global middleware to pass flash and currUser to all EJS files
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});

// ✅ Routes
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

// ✅ 404 handler
app.all("*", (req, res, next) => {
  next(new ExpressError(404, "Page not found"));
});

// ✅ Error handler
app.use((err, req, res, next) => {
  const { statusCode = 500, message = "Something went wrong!" } = err;
  res.status(statusCode).render("error.ejs", { message });
});

// ✅ Start server
app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
