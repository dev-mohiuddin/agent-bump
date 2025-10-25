import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";


function Pagination({pagination, paginate}){
    return(
                <div className="flex justify-between items-center mt-4">
          <div className="text-sm text-muted-foreground">
            Page {pagination.page} of {Math.ceil(pagination.total / pagination.limit)}
          </div>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => paginate(pagination.page - 1)}
              disabled={pagination.page === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {(() => {
              const totalPages = Math.ceil(pagination.total / pagination.limit);
              const current = pagination.page;
              const delta = 2;
              let start = Math.max(1, current - delta);
              let end = Math.min(totalPages, current + delta);

              if (current <= delta) {
                end = Math.min(totalPages, 1 + 2 * delta);
              }
              if (current + delta > totalPages) {
                start = Math.max(1, totalPages - 2 * delta);
              }

              const pages = [];
              for (let i = start; i <= end; i++) {
                pages.push(i);
              }
              return pages.map((num) => (
                <Button
                  key={num}
                  variant={num === pagination.page ? "default" : "ghost"}
                  size="sm"
                  onClick={() => paginate(num)}
                >
                  {num}
                </Button>
              ));
            })()}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => paginate(pagination.page + 1)}
              disabled={pagination.page === Math.ceil(pagination.total / pagination.limit)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
    )
}


export default Pagination;