import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { blogCredit } from "@/redux/slice/user/auth-user";
import { Link } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Save, Wand2, ChevronRight, Copy } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDispatch } from "react-redux";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";
import { baseUrl } from "@/lib/http";
import { useUser } from "@/hooks/useUser";
import { useSelector } from "react-redux";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import InfiniteProgressBar from "@/components/common/Infinite-progressbar";
// import TextEditor from "@/components/TextEditor/TextEditor";
import { updateBlogContent, updateCurrentBlogContent } from "@/api/blog";
import Editor from "@/components/Editor2/Editor";
import { setHtmlContent, setSingleBlog } from "@/redux/slice/blog/single-blog";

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

// 🔄 Step-by-step loading steps with durations
const loadingSteps = [
  { message: "Generating Your Blog... Please Wait", duration: 4000 },
  { message: "Initializing blog generator...", duration: 3000 },
  { message: "Starting blog generation engine...", duration: 2000 },
  { message: "Conducting deep topic research...", duration: 7000 },
  { message: "Drafting blog outline...", duration: 5000 },
  { message: "Adding captivating title...", duration: 9000 },
  { message: "Writing post excerpt summary...", duration: 9000 },
  { message: "Preparing blog body structure...", duration: 6000 },
  { message: "✍️ Writing Blog Content", duration: 10000 },
  { message: "Section 1: Header, Content & Image...", duration: 10000 },
  { message: "Section 2: Header, Content & Image...", duration: 10000 },
  { message: "Section 3: Header, Content & Image...", duration: 9000 },
  { message: "Section 4: Header, Content & Image...", duration: 8000 },
  { message: "Section 5: Header, Content & Image...", duration: 9000 },
  { message: "🏷️ Final Touches", duration: 8000 },
  { message: "Generating SEO-friendly tags...", duration: 6000 },
  { message: "Finalizing blog content...", duration: 11000 },
  { message: "Almost there... preparing for display...", duration: 15000 },
];

const trendingTopics = [
  { title: "Top Things to Know Before Buying a Home", visitors: "120k" },
  { title: "10 Budget-Friendly Home Decor Ideas That Look Expensive", visitors: "110k" },
  { title: "How to Create a Minimalist Living Space That Works", visitors: "105k" },
  { title: "Best Indoor Plants for Low Light Homes in 2025", visitors: "95k" },
  { title: "Why More People Are Choosing Tiny Homes This Year", visitors: "98k" },
  { title: "Smart Home Essentials for First-Time Buyers", visitors: "102k" },
];

function CreateBlog2() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.authUser);
  const [question, setQuestion] = useState("");
  const [content, setContent] = useState(null);
  const [id, setId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState("");

  const simulateLoadingSteps = async () => {
    for (const step of loadingSteps) {
      setLoadingStep(step.message);
      await new Promise((resolve) => setTimeout(resolve, step.duration));
    }
  };

  const handleAsk = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setContent("");
    setLoadingStep(loadingSteps[0].message);

    simulateLoadingSteps(); // run async in background

    try {
      const response = await fetch(`${baseUrl}/api/ai`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: user?.token ? `Bearer ${user?.token}` : undefined,
        },
        body: JSON.stringify({ sessionId: question, prompt: question }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log(data)
      if (data.status) {
        dispatch(blogCredit());
      }

      if (data && data.data) {
        const blogData = data.data;
        const formattedHtml = formatBlogDataToHtml(blogData);
        setContent(formattedHtml);
        toast.success("Blog content generated successfully!");
      } else {
        throw new Error("API returned no blog data.");
      }
    } catch (error) {
      console.error("Failed to fetch blog content:", error);
      toast.error("Failed to fetch blog content.");
    } finally {
      setLoading(false);
      setLoadingStep("");
    }
  };


  
    function saveBlog(){
  
  
      updateCurrentBlogContent(content).then(data=>{
         console.log(data)
         if(data.status){

          toast.success("Blog post updated successfully!");
          }
  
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


        useEffect(() => { 
          if(content !== null){
            dispatch(setHtmlContent(content));
          }
        }, [content]);  
    
  




  return (
    <div className="max-w-4xl flex flex-col h-[calc(100vh-56px)] justify-between mx-auto py-5 px-4 space-y-4">
      {content !== null ? (
        <div className="relative flex-1">
          <Card className="h-full">
            <CardContent className="py-6 space-y-4 h-full">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">AI Generated Blog</h2>
               <div className="flex gap-2">

              <a
                href={"/preview"}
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
            {/* Loading Step View */}
            {loading && loadingStep && (
              <Card className="bg-muted backdrop-blur-3xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-96 h-32 mt-10">
                <div className="relative">
                  <CardContent className="py-4 text-sm flex flex-col gap-3">
                    <p className="text-black text-base dark:text-white font-medium flex flex-col gap-1">
                      <InfiniteProgressBar />
                      {loadingStep}
                    </p>
                    <p className="text-sm  italic">
                      Please wait crafting your blog masterpiece...
                    </p>
                  </CardContent>
                </div>
              </Card>
            )}
          </Card>
        </div>
      ) : (
        <ScrollArea className="flex-1 relative overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((col) => (
              <div key={col}>
                <h2 className="font-semibold text-xl mb-4">
                  Trending Topics 🔥
                </h2>
                <div className="space-y-4">
                  {trendingTopics.map((topic, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-4 border rounded-lg p-3 shadow-sm hover:shadow-md transition"
                      onClick={() => setQuestion(topic.title)}
                    >
                      <div className="space-y-1.5">
                        <p className="font-medium">{topic.title}</p>
                        <div className="text-green-500 text-sm font-semibold flex gap-1 items-center">
                          +{topic.visitors}{" "}
                          <p className="text-sm text-black font-normal">
                            visitors
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="icon"
                        className="rounded-lg"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      )}
      <div>
        <Card>
          <CardContent className="py-3">
            <div className="flex gap-2">
              <Input
                placeholder="Write your blog title here..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="flex-1 focus-visible:ring-0 border-0 focus-visible:ring-offset-0"
              />
              {user?.credit < 1 ? (
                <Link to="/subscription">
                  <Button className="bg-custom-green-gradient text-black">
                    Buy Credit
                  </Button>
                </Link>
              ) : (
                <Button
                  className="bg-custom-green-gradient text-black"
                  onClick={handleAsk}
                  isLoading={loading}
                >
                  {loading ? (
                    "Generating..."
                  ) : (
                    <>
                      <Wand2 className="mr-2 h-4 w-4" /> Generate
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
        {/* <div className="flex flex-col md:flex-row gap-4 mt-4">
          <Select>
            <SelectTrigger className="w-full md:w-auto h-7">
              <SelectValue placeholder="Topic: How to Guide" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="how-to">How to Guide</SelectItem>
              <SelectItem value="listicle">Listicle</SelectItem>
              <SelectItem value="review">Review</SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className="w-full md:w-auto h-7">
              <SelectValue placeholder="Call to Action: Contact Agent" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="contact-agent">Contact Agent</SelectItem>
              <SelectItem value="subscribe">Subscribe</SelectItem>
              <SelectItem value="read-more">Read More</SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className="w-full md:w-auto h-7">
              <SelectValue placeholder="Length: Medium" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="short">Short</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="long">Long</SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className="w-full md:w-auto h-7">
              <SelectValue placeholder="Target: Buyer" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="buyer">Buyer</SelectItem>
              <SelectItem value="seller">Seller</SelectItem>
              <SelectItem value="agent">Agent</SelectItem>
            </SelectContent>
          </Select>
        </div> */}
      </div>
    </div>
  );
}

export default CreateBlog2;
