import { FiScissors, FiLayers, FiImage, FiTrash2 } from "react-icons/fi";
import { HiOutlineDocumentText } from "react-icons/hi2";
import { FiRotateCw } from "react-icons/fi";

export const TOOLS = [
  {
    title: "Merge PDF",
    description:
      "Combine PDFs in the order you want with the easiest PDF merger available.",
    icon: FiLayers,
    href: "/merge-pdf",
    category: "Organize PDF",
  },
  {
    title: "Split PDF",
    description: "Extract selected pages from a PDF file quickly and easily.",
    icon: FiScissors,
    href: "/split-pdf",
    category: "Organize PDF",
  },
  {
    title: "JPG to PDF",
    description:
      "Convert JPG and PNG images into a PDF file quickly and easily.",
    icon: FiImage,
    href: "/jpg-to-pdf",
    category: "Convert PDF",
  },
  {
    title: "PDF to JPG",
    description: "Convert PDF pages into high-quality JPG images instantly.",
    icon: HiOutlineDocumentText,
    href: "/pdf-to-jpg",
    category: "Convert PDF",
  },
  {
    title: "Compress PDF",
    description: "Reduce file size while optimizing for maximal PDF quality.",
    icon: HiOutlineDocumentText,
    href: "/compress-pdf",
    category: "Optimize PDF",
  },
  {
    title: "Rotate PDF",
    description:
      "Rotate all pages or selected pages in a PDF file quickly and easily.",
    icon: FiRotateCw,
    href: "/rotate-pdf",
    category: "Organize PDF",
  },
  {
    title: "Remove Pages",
    description: "Delete selected pages from a PDF file quickly and easily.",
    icon: FiTrash2,
    href: "/remove-pages",
    category: "Organize PDF",
  },
];
