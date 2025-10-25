import Pusher from "pusher-js";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setNewMessage } from "../redux/slice/notification/notification-slice"

function usePusher(){

    const PUSHER_KEY = import.meta.env.VITE_PUSHER_KEY || "aad873db4f4a6d3fbc72";
    const PUSHER_CLUSTER = import.meta.env.VITE_PUSHER_CLUSTER || "ap2";
    const dispatch = useDispatch();


    useEffect(() => {

        console.log("Initializing Pusher...");

        const pusher = new Pusher("aad873db4f4a6d3fbc72", {
            cluster: "ap2",
        });

        const channel = pusher.subscribe("auto_blogger");

        const handleCallEvent = (data) => {

            if(data?.message?.status == true){
                dispatch(setNewMessage(data?.message?.data))
            }


        };

        channel.bind("new_signup", handleCallEvent);

        
        return () => {

            console.log("Cleaning up Pusher...");

            channel.unbind("new_signup", handleCallEvent);
            pusher.unsubscribe("auto_blogger");
            pusher.disconnect();
        };
    }, []);


    return true;
}


export default usePusher;