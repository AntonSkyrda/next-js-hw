import { ICar } from "@/models/ICar";
import { FC } from "react";

type CarPropsType = {
    car: ICar;
};

export const CarComponent: FC<CarPropsType> = ({ car }) => {
    return (
        <div
            className="
        group relative rounded-2xl border border-slate-200 bg-white p-4
        shadow-sm transition hover:-translate-y-0.5 hover:shadow-md
        dark:border-slate-800 dark:bg-slate-900
      "
        >
            <div className="mb-2 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {car.brand}
                </h2>

                <span
                    className="
            rounded-full bg-slate-100 px-2 py-0.5 text-xs
            text-slate-700 dark:bg-slate-800 dark:text-slate-300
          "
                    title="Manufactured year"
                >
          {car.year}
        </span>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300">
                Price: € <span className="font-medium text-slate-900 dark:text-white">{car.price}</span>
            </p>
            <span
                className="
          pointer-events-none absolute inset-x-4 bottom-3 h-0.5
          rounded bg-slate-200 opacity-0 transition
          group-hover:opacity-100 dark:bg-slate-700
        "
            />
        </div>
    );
};
