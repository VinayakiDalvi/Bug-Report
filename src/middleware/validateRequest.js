export const validateRequest = (schema) =>{
    return (req,res,next)=>{
        const result =schema.safeParse(req.body);
        if(!result.success)
        {
            const formatted = result.error.format();
            const flatErrors = result.error.errors.map(e => e.message);
            return res.status(400).json({ message: flatErrors.join(", ") });
        }
        req.body = result.data;
        next();
    }
}