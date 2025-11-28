import registerModel from "../models/auth.Models.js"


const registerController = async (request,response) => {

    const { username , email , password } = request.body;

    const existing = await registerModel.findOne({email})

    if(existing) return response.status(409).json({
        message:"username already register ."
    })

    const data = await registerModel.create({
        username,
        email,
        password
    })





    return response.status(201).json({
        message:"Auth Registers .",
        data:data
    })

}

export {
    registerController,
}