import { getAllCars } from "@/services/api.service";
import { ICar } from "@/models/ICar";
import { CarComponent } from "@/components/car-component/CarComponent";

export const CarsComponent = async () => {
    const cars: ICar[] = await getAllCars();

    return (
        <div className="mx-auto max-w-6xl px-4 py-6">
            <h1 className="mb-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Cars
            </h1>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cars.map((car) => (
                    <CarComponent key={car.id} car={car} />
                ))}
            </div>
        </div>
    );
};
