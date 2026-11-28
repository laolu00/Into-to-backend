import connectDB from "./config/database.js";
import app from "./config/app.js";
import 'dotenv/config';


const startServer = async () => {
    try {

        await connectDB();
            
             
        app.on("error", (error) => { console.log("ERROR", error);   // to check if there are any errors 
          throw error;
      });
  
  
      app.listen(process.env.PORT || 8000, () => {   // app will listen
          console.log(` Server is running at port :  ${process.env.PORT}`);      
      });
  } catch (error) {
      console.log("MONGO db connection failed !!! ", error);
      
  }
  }
  
  startServer();