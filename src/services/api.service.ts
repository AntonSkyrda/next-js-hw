import axios from "axios";
import {baseUrl} from "@/constants/urls";
import {ICar} from "@/models/ICar";

const axiosInstance = axios.create({
    baseURL: baseUrl,
    headers: {
        "Content-Type": "application/json",
    }
})

export const getAllCars = async (): Promise<ICar[]> => {
    const response = await axiosInstance.get<ICar[]>("/cars")

    return response.data
}

export const createCar = async (car: ICar): Promise<void> => {
    await axiosInstance.post("/cars", car)
}