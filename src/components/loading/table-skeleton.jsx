import { Skeleton } from "@/components/ui/skeleton";

const TableSkeleton = ({ rows = 5, cols = 7 }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500 border-b">
            <th className="p-2">#</th>
            {[...Array(cols - 1)].map((_, i) => (
              <th key={i} className="p-2">Loading...</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[...Array(rows)].map((_, rowIndex) => (
            <tr key={rowIndex} className="border-b">
              {[...Array(cols)].map((_, colIndex) => (
                <td key={colIndex} className="p-2">
                  <Skeleton className="h-4 w-full" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableSkeleton;
