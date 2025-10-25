import { useEffect, useState } from 'react';
import '../../components/Editor2/editor.css';
import 'react-quill/dist/quill.snow.css';
import { useSelector } from "react-redux";
import { useParams } from 'react-router-dom';

function LivePreview(){

// const { id } = useParams();
const [content, setContent] = useState('<p>Hello, <strong>world</strong>! Start typing here...</p>');
const [loading, setLoading] = useState(false);
const { singleBlog } = useSelector((state) => state?.singleBlog);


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


  useEffect(() => { 

    if( singleBlog && singleBlog?.hasHtmlContent == true){

      setContent(singleBlog?.htmlContent);
    }else{
      const formattedHtml = formatBlogDataToHtml(singleBlog?.blog[0]);
      setContent(formattedHtml);
    }

  }, [singleBlog]);

  if (!singleBlog) {
    <p>No blog selected!</p>;
  }



    return(
        <section className="w-full h-full flex items-center justify-center p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12">
            <div  className="ql-snow">
                <div 
                    className="w-full h-full max-w-screen-sm sm:max-w-screen-md md:max-w-screen-lg lg:max-w-screen-xl xl:max-w-screen-2xl mx-auto ql-editor" 
                    dangerouslySetInnerHTML={{ __html: content }} 
                />
            </div>

        </section>
    )
}


export default LivePreview;