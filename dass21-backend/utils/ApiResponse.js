class ApiResponse{
 static success(res,data,message="Success"){
   return res.status(200).json({success:true,message,data});
 }
 static error(res,status=500,message="Error"){
   return res.status(status).json({success:false,message});
 }
}
module.exports=ApiResponse;
