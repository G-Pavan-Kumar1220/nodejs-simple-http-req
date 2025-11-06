const http = require("http");

const port = 3000;

http.createServer((req, res) => {
    const { url } = req;

    // HOME PAGE
    if (url === '/' || url === '/home') {
        res.writeHead(200, { "content-type": "text/html" });
        return res.end(`
<!DOCTYPE html>
<html>
<head>
    <title>Home Page</title>
</head>
<body style="margin:0; font-family: Arial, sans-serif; background:#f1f1f1;">

    <div style="background:#2b7a78; padding:20px; text-align:center; color:white;">
        <h1 style="margin:0;">Welcome to My Website</h1>
        <p style="margin:0;">Simple Home Page with Inline CSS</p>
    </div>

    <div style="text-align:center; background:#def2f1; padding:15px;">
        <a href="/home" style="margin:0 15px; text-decoration:none; color:#17252a; font-weight:bold;">Home</a>
        <a href="/about" style="margin:0 15px; text-decoration:none; color:#17252a; font-weight:bold;">About</a>
        <a href="/contact" style="margin:0 15px; text-decoration:none; color:#17252a; font-weight:bold;">Contact</a>
    </div>

    <div style="padding:30px; text-align:center;">
        <h2>Clean Clothes, Happy Life</h2>
        <p style="max-width:600px; margin:auto; font-size:18px; color:#333;">
            This is a simple home page created using HTML with inline CSS. 
        </p>

        <img src="https://via.placeholder.com/600x250" 
             alt="Banner Image"
             style="margin-top:20px; border-radius:10px; width:80%; max-width:600px;">
    </div>

    <div style="background:#2b7a78; padding:12px; text-align:center; color:white;">
        © 2025 My Website | Built with HTML & Inline CSS
    </div>

</body>
</html>
        `);
    }

    // ABOUT PAGE
    if (url === '/about') {
        res.writeHead(200, { "content-type": "text/html" });
        return res.end(`
<!DOCTYPE html>
<html>
<head>
    <title>About Page</title>
</head>
<body style="margin:0; font-family: Arial, sans-serif; background:#f1f1f1;"> 

    <div style="background:#2b7a78; padding:20px; text-align:center; color:white;">
        <h1 style="margin:0;">About Us</h1>
        <p style="margin:0;">Know more about our service</p>
    </div>

    <div style="text-align:center; background:#def2f1; padding:15px;">
        <a href="/home" style="margin:0 15px; text-decoration:none; color:#17252a; font-weight:bold;">Home</a>
        <a href="/about" style="margin:0 15px; text-decoration:none; color:#17252a; font-weight:bold;">About</a>
        <a href="/contact" style="margin:0 15px; text-decoration:none; color:#17252a; font-weight:bold;">Contact</a>
    </div>

    <div style="padding:30px; text-align:center;">
        <h2>Who We Are</h2>
        <p style="max-width:600px; margin:auto; font-size:18px; color:#333;">
            We are dedicated to providing high-quality services that make your life easier. 
        </p>

        <img src="https://via.placeholder.com/500x240" 
             alt="About Image"
             style="margin-top:20px; border-radius:10px; width:80%; max-width:500px;">
    </div>

    <div style="background:#2b7a78; padding:12px; text-align:center; color:white;">
        © 2025 My Website | About Page
    </div>

</body>
</html>
        `);
    }
    if (url === '/contact') {
        res.writeHead(200, { "content-type": "text/html" });
        return res.end(`
<!DOCTYPE html>
<html>
<head>
    <title>Contact Page</title>
</head>
<body style="margin:0; font-family: Arial, sans-serif; background:#f1f1f1;"> 

    <div style="background:#2b7a78; padding:20px; text-align:center; color:white;">
        <h1 style="margin:0;">Contact Us</h1>
        <p style="margin:0;">Know more about our service</p>
    </div>

    <div style="text-align:center; background:#def2f1; padding:15px;">
        <a href="/home" style="margin:0 15px; text-decoration:none; color:#17252a; font-weight:bold;">Home</a>
        <a href="/about" style="margin:0 15px; text-decoration:none; color:#17252a; font-weight:bold;">About</a>
        <a href="/contact" style="margin:0 15px; text-decoration:none; color:#17252a; font-weight:bold;">Contact</a>
    </div>

    <div style="padding:30px; text-align:center;">
        <h2>Who We Are</h2>
        <p style="max-width:600px; margin:auto; font-size:18px; color:#333;">
            We are dedicated to providing high-quality services that make your life easier. 
        </p>

        <img src="https://via.placeholder.com/500x240" 
             alt="About Image"
             style="margin-top:20px; border-radius:10px; width:80%; max-width:500px;">
    </div>

    <div style="background:#2b7a78; padding:12px; text-align:center; color:white;">
        © 2025 My Website | About Page
    </div>

</body>
</html>
        `);
    }

    // 404 PAGE
    res.writeHead(404, { "content-type": "text/html" });
    res.end("<h1>404 - Page Not Found</h1>");

}).listen(port, () => {
    console.log("server is running");
});
