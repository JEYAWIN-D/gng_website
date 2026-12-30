import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';

export const NotFoundPage: React.FC = () => (
  <>
    <SeoHead
      title="Page Not Found | GNG Cartons Private Limited"
      description="The requested page could not be found."
      canonicalPath="/404"
    />
    <section className="cad-grid-light flex min-h-[75vh] items-center bg-[#F7F4EF] pt-32">
      <div className="editorial-container max-w-2xl py-20">
        <p className="type-label text-[#A85D2B]">Error 404 // Route Not Found</p>
        <h1 className="type-page mt-4 text-[#1C1613]">This page is not in our catalogue.</h1>
        <p className="type-body-lg mt-5 text-[#5A534D]">
          The link you followed may have moved or been updated. Explore our product divisions or
          return home to find what you need.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link to="/" className="btn-dark">
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link to="/products" className="btn-copper">
            Browse Products
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  </>
);
