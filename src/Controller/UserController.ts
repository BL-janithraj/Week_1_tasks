import { Request, Response } from "express";
import { User } from "../Entity/User";
import { createService, deleteUserService, getAllUserService, getUserService, updateService } from "../Service/UserService";

//create
export async function createUser(req: Request, res: Response) {
    try {
        const { name, phoneNo } = req.body
        const newUser = new User();
        newUser.name = name;
        newUser.phoneNo = phoneNo;
        const saveUser = await createService(newUser);
        if (saveUser) {
            return res.status(200).json({
                message: "Succesffuly created the user account",
                data: saveUser
            })
        }
        return res.status(400).json({
            message: "unable to create the user account"
        })
    }
    catch (error) {
        return res.status(200).json({ message: "unable to create the user account" })
    }
}

export async function updateUser(req: Request, res: Response) {
    try {
        const id = req.params.id
        const { name, phoneNo } = req.body

        const userDetails = await getUserService(Number(id));
        if (!userDetails) {
            return res.status(200).json({
                message: "the user data is not found"
            })
        }

        if (userDetails) {
            userDetails.name = name;
            userDetails.phoneNo = phoneNo;
            const updateUser = await updateService(userDetails.userId, userDetails);
            if (updateUser) {
                return res.status(200).json({
                    message: "Succesffuly Update the user account",
                    data: updateUser
                })
            }
            return res.status(400).json({
                message: "unable to create the user account"
            })
        }
    }
    catch (error) {
        return res.status(200).json({ message: "unable to create the update account" })
    }
}

export async function getUserDetails(req: Request, res: Response) {
    const userId =  Number (req.params.id);

    const userDeatils = await getUserService(userId);

    if (!userDeatils) {
            return res.status(400).json({
                message: "Invalid User data"
            })
    }
   
     return res.status(200).json({
        message: "Successfully get the user datas",
        data: userDeatils
     })
}


export async function getAllUserDetails(req: Request, res: Response) {
    

    const userDeatils = await getAllUserService();

    if (!userDeatils) {
            return res.status(400).json({
                message: "Invalid User data"
            })
    }
   
     return res.status(200).json({
        message: "Successfully get the user datas",
        data: userDeatils
     })
}



export async function deleteUserDatas(req: Request, res: Response) {
    
 const userId =  Number (req.params.id);

    const userDeatils = await getUserService(userId);

    if (!userDeatils) {
            return res.status(400).json({
                message: "Invalid User data"
            })
    }

    await deleteUserService(userId);
    return res.status(200).json({
        message: "Successfully delete the user datas"
     })

}