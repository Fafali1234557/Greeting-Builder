function createGreeting(firstName, lastName,timeOfDay) {
    
    console.log("greeting");
}

function formatName(firstName, lastName) {
    return `${firstName} ${lastName}`;
}

function getGreeting(timeOfDay) {
    if (timeOfDay === "morning") {
        return "Good morning";
    } else if (timeOfDay === "afternoon") {
        return "Good afternoon";
    } else {
        return "Good evening";
    }
}