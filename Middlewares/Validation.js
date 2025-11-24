const { body , validationResult } = require('express-validator')

exports.validSignUp = [
    body('email', 'Wrong Email').isEmail(),
    body('password', 'You password must contain min 8 char').isLength({min : 8})
]

exports.validSignIn = [
    body('email', "Héééreuur").isEmail()
]


exports.validation=(req,res,next)=>{
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
        return res.status(400).send(errors)
    }

    next()
}