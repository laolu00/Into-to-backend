import connectDB from "./config/database.js";
import app from "./config/app.js";
import 'dotenv/config';


const startServer = async () => {
    try {
        await connectDB();
            console.log("https://github.com/login?client_id=0120e057bd645470c1ed&return_to=%2Flogin%2Foauth%2Fauthorize%3Fclient_id%3D0120e057bd645470c1ed%26code_challenge%3DZPteoEox5u_CZf0wF3tFDaRkdDUAIuz8k2vpSMMox98%26code_challenge_method%3DS256%26redirect_uri%3Dhttp%253A%252F%252F127.0.0.1%253A56345%252F%26response_type%3Dcode%26scope%3Drepo%2Bgist%2Bworkflow%26state%3Ddc07bb14e294417cb200cbbfd0de8abf");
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