import Pusher from "pusher-js";
import { useEffect, useState } from "react";

function Notification(){

    const PUSHER_KEY = import.meta.env.VITE_PUSHER_KEY
    const PUSHER_CLUSTER = import.meta.env.VITE_PUSHER_CLUSTER

    console.log(PUSHER_KEY)

    useEffect(() => {

        console.log("Initializing Pusher...");

        const pusher = new Pusher(PUSHER_KEY, {
            cluster: PUSHER_CLUSTER,
        });

        const channel = pusher.subscribe("auto_blogger");

        const handleCallEvent = (data) => {
            console.log(data)
        };

        channel.bind("new_signup", handleCallEvent);

        
        return () => {

            console.log("Cleaning up Pusher...");

            channel.unbind("new_signup", handleCallEvent);
            pusher.unsubscribe("auto_blogger");
            pusher.disconnect();
        };
    }, []);


    return(
        <div>

        </div>
    )
}


export default Notification;