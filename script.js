let chatBox = document.getElementById("chat-box");

function sendMessage(){

    let input = document.getElementById("message");

    let text = input.value.trim();

    if(text=="")
        return;

    let user = document.createElement("div");

    user.className="user";

    user.innerHTML=text;

    chatBox.appendChild(user);

    input.value="";

    chatBox.scrollTop=chatBox.scrollHeight;

    setTimeout(replyMessage,1000,text);

}

function replyMessage(text){

    let bot=document.createElement("div");

    bot.className="bot";

    if(text.toLowerCase().includes("hello") || text.toLowerCase().includes("hi")){

        bot.innerHTML="Hello 😊 How can I help you?";

    }

    else if(text.toLowerCase().includes("price")){

        bot.innerHTML="Our products start from ₹999.";

    }

    else if(text.toLowerCase().includes("order")){

        bot.innerHTML="Please provide your Order ID.";

    }

    else if(text.toLowerCase().includes("refund")){

        bot.innerHTML="Refund will be processed within 5 working days.";

    }

    else if(text.toLowerCase().includes("contact")){

        bot.innerHTML="Email : support@gmail.com";

    }

    else if(text.toLowerCase().includes("thank")){

        bot.innerHTML="You're Welcome 😊";

    }

    else if(text.toLowerCase().includes("bye")){

        bot.innerHTML="Thank you. Have a Nice Day!";

    }

    else{

        bot.innerHTML="Thank you for contacting us. Our team will reach you shortly.";

    }

    chatBox.appendChild(bot);

    chatBox.scrollTop=chatBox.scrollHeight;

}

document.getElementById("message").addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        sendMessage();

    }

});