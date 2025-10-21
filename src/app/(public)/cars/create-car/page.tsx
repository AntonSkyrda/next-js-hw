import Form from "next/form";
import { saveCar } from "@/server-actions/serverActions";

const CreateCarPage = () => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-10 px-4">
            <div className="mx-auto w-full max-w-lg">
                <h2 className="mb-6 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    Fill the form
                </h2>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                    <Form action={saveCar} className="space-y-5">
                        <div className="grid gap-1">
                            <label htmlFor="brand" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Brand
                            </label>
                            <input
                                id="brand"
                                type="text"
                                name="brand"
                                placeholder="e.g. BMW"
                                required
                                className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-slate-900
                           shadow-sm outline-none transition placeholder:text-slate-400
                           focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20
                           dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                pattern="^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$"
                            />
                        </div>

                        <div className="grid gap-1">
                            <label htmlFor="price" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Price
                            </label>
                            <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400 dark:text-slate-500">
                  €
                </span>
                                <input
                                    id="price"
                                    type="number"
                                    name="price"
                                    placeholder="20000"
                                    required
                                    className="h-11 w-full rounded-xl border border-slate-300 bg-white pl-8 pr-3 text-slate-900
                             shadow-sm outline-none transition placeholder:text-slate-400
                             focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20
                             dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                    min="0"
                                    max="1000000"
                                />
                            </div>
                        </div>

                        <div className="grid gap-1">
                            <label htmlFor="year" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Manufactured year
                            </label>
                            <input
                                id="year"
                                type="number"
                                name="year"
                                placeholder="2020"
                                required
                                className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-slate-900
                           shadow-sm outline-none transition placeholder:text-slate-400
                           focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20
                           dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                min="1990"
                                max="2025"
                            />
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 px-5
                           font-medium text-white shadow-sm transition hover:bg-blue-700
                           focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30
                           disabled:opacity-60"
                            >
                                Save
                            </button>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    );
};

export default CreateCarPage;
