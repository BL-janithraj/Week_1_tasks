import { AppDataSource } from "../database";
import { User } from "../Entity/User";

const userRepo =  AppDataSource.getRepository(User);

// create 
export async function  createService (data: User) {
const saveUser = await userRepo.save(data);
return saveUser
}

// getUserDatas
export async function getUserService (id: number) {
const saveUser = await userRepo.findOne({
    where: {
        userId: id
    }
});
return saveUser
}

//update
export async function  updateService (id: number, data: User) {
const saveUser = await userRepo.update(id, data);
return saveUser
}

// getalluserDatas
export async function getAllUserService () {
const saveUser = await userRepo.find();
return saveUser
}

// deleteUserDatas
export async function deleteUserService (id: number) {
const saveUser = await userRepo.delete(id);
return saveUser
}