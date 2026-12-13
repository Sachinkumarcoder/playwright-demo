function generateRandomEmail(){
    return `user${Date.now()}@test.com`
}

function generateRandomPassword(){
    return `User#${Math.floor(Math.random()*1000)}`
}

function formatstring(text){
    const newstr = text.replaceAll("|","");
    const filteredstring = newstr.replaceAll(" ","");
    return filteredstring;
}