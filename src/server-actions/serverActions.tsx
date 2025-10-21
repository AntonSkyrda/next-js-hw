"use server";

import { createCar } from "@/services/api.service";
import {redirect} from "next/navigation";

export async function saveCar(formData: FormData) {
    const brand = String(formData.get("brand") ?? "").trim();
    const priceRaw = formData.get("price");
    const yearRaw = formData.get("year");

    const price = priceRaw != null ? Number(priceRaw) : NaN;
    const year = yearRaw != null ? Number(yearRaw) : NaN;

    if (!brand || Number.isNaN(price) || Number.isNaN(year)) {
        throw new Error("Invalid form data");
    }

    const car = { brand, price, year };

    await createCar(car);
    redirect("/cars");
}
