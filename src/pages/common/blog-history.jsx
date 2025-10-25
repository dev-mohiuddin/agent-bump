import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { MoreVertical, Eye } from "lucide-react";
import { useSelector } from "react-redux";
import { deleteBloById, getAllBlogByUserId, getAllBlogHistory } from "@/api/blog";
import TableSkeleton from "@/components/loading/table-skeleton";
import { useNavigate } from "react-router-dom";
import { setSingleBlog } from "@/redux/slice/blog/single-blog";
import { useDispatch } from "react-redux";
import Pagination from "@/components/common/Pagination";
import { useToast } from "@/hooks/use-toast";

function BlogHistory() {
  const [allBlog, setAllBlog] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((state) => state.authUser);
  const [pagination, setPagination] = useState({ page: 1, limit:6, total: 1 });
  const navigate = useNavigate();
  const dispatch = useDispatch();

   const { toast } = useToast();

  const fetchBlog = async (pagination) => {
    try {
      setLoading(true);
      const res =
        user?.role === "owner"
          ? await getAllBlogHistory(pagination)
          : await getAllBlogByUserId(user?._id, pagination);
          // console.log(res)
      if (res.status === true) {
        setAllBlog(res.data);
        setPagination({...pagination, total:res?.total})
      }
    } catch (error) {
      console.error("Failed to fetch blog", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlog(pagination);
  }, [pagination.page]);

  function paginate(page){
    setPagination({...pagination, page})
  }

  const viewBlog = (blogItem) => {
    dispatch(setSingleBlog(blogItem));

    navigate(`/blog-history/view-single-blog/${blogItem._id}`);
  };


  function deleteBlog(id){
    if(confirm("Do you wanted to delete this blog?")){

      deleteBloById(id).then((data)=>{
        if(data.status == true){
          toast({
            title: "Blog delete successfully.",
          });

          fetchBlog(pagination);
        }
      })
    }
    
  }

  return (
    <div className="container py-4">
      <Card className="p-4">
        <h2 className="text-xl font-bold mb-4">Blog History</h2>

        <div className="overflow-x-auto">
          {loading ? (
            <TableSkeleton />
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="p-2">Title</th>
                  <th className="p-2">Created At</th>
                  <th className="p-2">Tags</th>
                  <th className="p-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {allBlog?.map((blogItem) => (
                  <tr
                    key={blogItem._id}
                    className="border-b hover:bg-stone-100 dark:hover:bg-stone-800"
                  >
                    <td className="p-2 capitalize">
                      {blogItem.blog[0]?.title || "Untitled"}
                    </td>
                    <td className="p-2">
                      {new Date(blogItem?.createdAt)?.toLocaleString()}
                    </td>
                    <td className="p-2">
                      {blogItem.blog[0]?.tags?.slice(0, 3)?.map((tag, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary" 
                          className="mr-1 my-0.5"
                        >
                          {tag}
                        </Badge>
                      ))}
                      {blogItem.blog[0]?.tags?.length > 3 && (
                        <Badge variant="secondary" className={""}>
                          +{blogItem?.blog[0]?.tags?.length - 3}
                        </Badge>
                      )}
                    </td>
                    <td className="p-2">
                      <div className="flex space-x-1">
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button size="icon" variant="ghost">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-32">
                            <Button
                              variant="ghost"
                              className="w-full justify-start"
                              onClick={() => viewBlog(blogItem)}
                            >
                              View
                            </Button>
                            <Button
                              variant="ghost"
                              className="w-full justify-start text-red-500"
                              onClick={() =>
                                deleteBlog(blogItem._id)
                              }
                            >
                              Delete
                            </Button>
                          </PopoverContent>
                        </Popover>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <Pagination pagination={pagination} paginate={paginate} />
        </div>
      </Card>
    </div>
  );
}

export default BlogHistory;
