import { createSlice ,createAsyncThunk } from "@reduxjs/toolkit";
const initialState= {
    result:'empty',
    weather:{},
    isLoding: true,

}
const axios = require('axios');
 console.log('befor async') 
export const fetchWeather =createAsyncThunk("fetchapiweather", async()=>{
  
    const response= await  axios.get
    ('https://api.openweathermap.org/data/2.5/weather?lat=44.34&lon=10.99&appid=ab9fc1321ca3962f2f7e2ddd000bd097'
        
    //  {
    //     cancelTocenn: new axios.CancelToken((c)=>{
    //        console.log('the cc is',c) 
    //     })
    //  }
    );
 
    
   const degree=Math.round(response.data.main.temp-272.15);
    const discription = response.data.weather[0].description;
    const min =Math.round(response.data.main.temp_min-272.15);
    const max =Math.round(response.data.main.temp_max-272.15);
   const icon=response.data.weather[0].icon;

      console.log('the response is',response)
    return {number:degree,
        discription:discription,
        min,
        max,
        icon:`https://openweathermap.org/img/wn/${icon}@2x.png`,
    }
   
}) 

  console.log('calling api fetch weather in axios from slice')
console.log('the fetchWeather is',fetchWeather )
export const weatherSlice =createSlice({
    name:"weather",
    initialState:initialState,   
    reducers:{
   
    },
    extraReducers(bulder){
        console.log('the bulder is',bulder)
        bulder.addCase(fetchWeather.pending,(state,action)=>{
             console.log("the state and action",state,action)
             state.isLoding= false;
        }).addCase(fetchWeather.fulfilled,(state,action)=>{
            console.log('==============***************')
            console.log(action,state)
          state.weather = action.payload;
        }).addCase(fetchWeather.rejected,(state,action)=>{
            console.log('the fetch rejected is',state,action)
            
            state.isLoding = true;
        })
    }

})

export const {api} = weatherSlice.actions;
export  const weatherReducer= weatherSlice.reducer;