import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Copy, Save } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { updateBlogContent } from "@/api/blog";
import Editor from "@/components/Editor2/Editor";
import { setHtmlContent } from "@/redux/slice/blog/single-blog";
// import Editor from "@/components/Editor/Editor";
// import TextEditor from "@/components/TextEditor/TextEditor";






const formatBlogDataToHtml = (blogData) => {
  if (!blogData) return "";

  let html = `<h1>${blogData.title}</h1>`;
  html += `<p><em>${blogData.excerpt}</em></p><br/>`;

  blogData.sections.forEach((section) => {
    html += `<h2>${section.heading}</h2>`;
    if (section.image_url) {
      html += `<p><img src="${section.image_url}" alt="${
        section.image_title || section.heading
      }" style="max-width: 100%; height: auto; border-radius: 8px; margin: 1em 0;" /></p>`;
    }
    html += `<p>${section.content}</p><br/>`;
  });

  html += `<h3>Conclusion</h3>`;
  html += `<p>${blogData.conclusion}</p><br/>`;

  if (blogData.tags && blogData.tags.length > 0) {
    html += `<p><strong>Tags:</strong> ${blogData.tags.join(", ")}</p>`;
  }

  return html;
};

function ViewSingleBlog() {
  const { id } = useParams();
  const [content, setContent] = useState('<p>Hello, <strong>world</strong>! Start typing here...</p>');
  const [loading, setLoading] = useState(false);
  const { singleBlog } = useSelector((state) => state?.singleBlog);
  const dispatch = useDispatch(); 


  useEffect(() => {

    if( singleBlog && singleBlog?.hasHtmlContent == true){

      setContent(singleBlog?.htmlContent);
    }else{
      const formattedHtml = formatBlogDataToHtml(singleBlog?.blog[0]);
      setContent(formattedHtml);
    }

  }, [id, singleBlog]);

  if (!singleBlog) {
    <p>No blog selected!</p>;
  }


  function saveBlog(){


    updateBlogContent(id, content).then(data=>{
      toast.success("Blog post updated successfully!");
       console.log(data)

    }).catch(error=>{
      console.log(error)
    })


  }

    const copyToClipboard = () => {
      if (content) {

        navigator.clipboard.writeText(content)
          .then(() => {
            console.log("Content copied to clipboard!")
            toast({
              title: "Content copied to clipboard!",
              variant: "default",
            });
          })
          .catch(err => {
            toast({
              title: "Failed to copy content!",
              variant: "destructive",
            });
            console.error('Failed to copy content: ', err);
          });
      }
    };


    // console.log(content)

    // update htmlcontent in redux when content changes
    useEffect(() => {
      if('<p>Hello, <strong>world</strong>! Start typing here...</p>' !== content){
        dispatch(setHtmlContent(content));
      }
    }, [content]);  

    

    



  return (
    <div className="max-w-4xl mx-auto py-5 px-4 space-y-6 ">
      <Card className="relative">
        <CardContent className="py-6 space-y-4 ">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">AI Generated Blog</h2>
            <div className="flex gap-2">


              <a
                href={"/preview/"}
                target="_blank"
                rel="noopener noreferrer"
                className=" w-[140px] h-[40px] border rounded-md flex items-center justify-center "
              >
                <Copy className="w-4 h-4 mr-2" /> Live Preview
              </a>

              <Button
                variant="outline"
                onClick={copyToClipboard}
                disabled={!content}
              >
                <Copy className="w-4 h-4 mr-2" /> Copy
              </Button>

              <Button
                variant="outline"
                onClick={saveBlog}
                disabled={!content}
              >
                <Save className="w-4 h-4 mr-2" /> Save
              </Button>

            </div>
          </div>
          <Separator />

          <Editor content={content} setContent={setContent} />

        </CardContent>
      </Card>
    </div>
  );
}

export default ViewSingleBlog;
