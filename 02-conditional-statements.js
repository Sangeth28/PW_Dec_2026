function getBrowser(browserName) { // Function declaration passing a parameter

    if (browserName === "chrome") {
        console.log("Supported browser is chrome");
    } else if (browserName==="edge") {
        console.log("Supported browser is edge");
    } else {
        console.log("Not a supported browser");
    }
}

getBrowser("firefox");  
