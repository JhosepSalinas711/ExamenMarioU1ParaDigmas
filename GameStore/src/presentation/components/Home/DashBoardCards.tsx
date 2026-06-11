

interface  props {
    title: string;
    countValue: number;
}

export const DashboardCards = ({ title, countValue,  }: props) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-4 flex flex-row items-center justify-between gap-4">
            <div className="flex flex-row items-center justify-center gap-2">
                <div>
                    <h2 className="text-lg font-bold mb-2 text-gray-700">{title}</h2>
                    <span className="text-gray-600">Total: </span>
                    <span className="text-gray-600">{countValue}</span>
                </div>
            </div>
        </div>
    );
};