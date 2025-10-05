function culc(theEquation){
    try{
        let e = eval(theEquation) 
        return e
    } catch (e){
        throw("math error")
    }

}
