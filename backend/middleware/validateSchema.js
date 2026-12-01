function validateSchema(req,res,next)
{
    const {name,email,department,age}=req.body;
    if (typeof name !== 'string' || typeof email !== 'string' || typeof department !== 'string' || typeof age !== 'number')
    {
        return res.json({error: "Invalid data type"});
    }
    if( name.trim() === ""||
        email.trim() === ""||
        department.trim()=== ""||
        age<18 || age>50
    ){
        return res.json({
            message:"Invalid Input"
        })
    }
    next();
}
export default validateSchema;