import { Employee } from "../Models/Employee.model.js";


export const getEmployee=async(request,response)=>{
    try{
        const {department,minSalary}=request.body;
        let {filter}={
            isDeleted:false
        }
        if(department){
            filter.department=department;
        }
        if(minSalary){
            filter.salary = { 
                $gte: Number(minSalary)
            }

        }
        const employees = await Employee.find(filter);

        response.status(200).json({message:"Employees get sucessfull ",data:employees});

    }catch(error){
        response.status(500).json({error:"Internal server error ",message:error.message})

    }
}




export const deleteEmployee=async(request,response)=>{
    try{
          const employee = await Employee.findById(request.params.id);

      if (!employee) {
      
        return response.status(404).json({
        success: false,
        message: "Employee not found "
      });
    }

    employee.isDeleted = true;
    await employee.save();

 response.status(200).json({ success: true,
      message: "Employee soft deleted successfully"
    });


    }catch(error){
        return response.status(500).json({message:"Internal servre error ",message:error.message});

    }
}






export const deletedEmployees=async(request,response)=>{
    try{

         const deletedEmployees = await Employee.find(
            { isDeleted: true }
        );
        response.status(200).json({message:"deleted Employees get sucessful ",  
            
      count: deletedEmployees.length,
      data: deletedEmployees
    
    });

    }catch(error){
        return response.status(500).json({error:"Internal server error ",message:error.message});

    }
}


