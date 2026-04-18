function togglePassword(){
    let pass = document.getElementById("password");

    if(pass.type === "password"){
        pass.type = "text";
    } else {
        pass.type = "password";
    }
}
app.post("/signup", (req, res) => {
    const {username, password, role} = req.body;

    // Check if user exists
    let existingUser = users.find(u => u.username === username);

    if(existingUser){
        return res.json({message: "User already exists"});
    }

    // Add new user
    users.push({username, password, role});

    res.json({message: "User created successfully"});
});