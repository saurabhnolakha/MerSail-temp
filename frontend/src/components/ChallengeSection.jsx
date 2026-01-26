import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const ChallengeSection = () => {
  return (
    <section
      id="challenge"
      className="py-24 px-6 lg:px-12"
      style={{ background: '#0a2547' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2
            className="text-4xl lg:text-5xl font-bold"
            style={{ color: '#F5F5F5', letterSpacing: '-0.02em' }}
          >
            The Challenge
          </h2>
          <p
            className="text-xl max-w-3xl mx-auto"
            style={{ color: 'rgba(245, 245, 245, 0.85)' }}
          >
            International trade faces massive inefficiencies. MerSail AI transforms complexity into simplicity.
          </p>
        </div>

        {/* Before: Existing Problem */}
        <div className="mb-20">
          <div className="mb-8">
            <div className="inline-block px-6 py-2 mb-4" style={{ background: 'rgba(207, 57, 24, 0.1)', border: '1px solid #CF3918' }}>
              <h3 className="text-2xl font-bold" style={{ color: '#CF3918' }}>
                The Existing Problem
              </h3>
            </div>
            <p className="text-lg" style={{ color: 'rgba(245, 245, 245, 0.85)' }}>
              Manual, disconnected processes requiring multiple touchpoints and coordination
            </p>
          </div>
          <div className="relative rounded-lg overflow-hidden shadow-2xl">
            <img
              src="https://customer-assets.emergentagent.com/job_mersail-solutions/artifacts/i9jca3t1_Complex%20Supply%20chain%20workflow-%201.png"
              alt="Complex Supply Chain Workflow - The Existing Problem"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Transition Arrow */}
        <div className="flex items-center justify-center my-12">
          <div className="flex items-center gap-4">
            <div className="h-1 w-16 lg:w-32" style={{ background: '#CF3918' }}></div>
            <div className="bg-[#CF3918] p-4 rotate-90">
              <ArrowRight className="w-8 h-8" style={{ color: '#F5F5F5' }} />
            </div>
            <div className="h-1 w-16 lg:w-32" style={{ background: '#CF3918' }}></div>
          </div>
        </div>

        {/* After: MerSail AI Solution */}
        <div className="mb-12">
          <div className="mb-8">
            <div className="inline-block px-6 py-2 mb-4" style={{ background: 'rgba(207, 57, 24, 0.1)', border: '1px solid #CF3918' }}>
              <h3 className="text-2xl font-bold" style={{ color: '#CF3918' }}>
                The MerSail AI Solution
              </h3>
            </div>
            <p className="text-lg" style={{ color: 'rgba(245, 245, 245, 0.85)' }}>
              Automating supply chain workflows for seamless international trade operations
            </p>
          </div>
          <div className="relative rounded-lg overflow-hidden shadow-2xl">
            <img
              src="https://customer-assets.emergentagent.com/job_mersail-solutions/artifacts/v6rfqt5p_MerSail_AI_New%20supply%20chain%20workflow%20.png"
              alt="MerSail AI New Supply Chain Workflow - The Solution"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Key Benefits */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="p-8" style={{ background: '#041635', border: '1px solid rgba(207, 57, 24, 0.2)' }}>
            <CheckCircle2 className="w-12 h-12 mb-4" style={{ color: '#CF3918' }} />
            <h4 className="text-xl font-bold mb-3" style={{ color: '#F5F5F5' }}>
              Reduce Complexity
            </h4>
            <p style={{ color: 'rgba(245, 245, 245, 0.85)' }}>
              Eliminate manual processes and streamline operations with AI-powered automation
            </p>
          </div>
          <div className="p-8" style={{ background: '#041635', border: '1px solid rgba(207, 57, 24, 0.2)' }}>
            <CheckCircle2 className="w-12 h-12 mb-4" style={{ color: '#CF3918' }} />
            <h4 className="text-xl font-bold mb-3" style={{ color: '#F5F5F5' }}>
              Save Time & Cost
            </h4>
            <p style={{ color: 'rgba(245, 245, 245, 0.85)' }}>
              Cut processing time by 70% and reduce operational costs significantly
            </p>
          </div>
          <div className="p-8" style={{ background: '#041635', border: '1px solid rgba(207, 57, 24, 0.2)' }}>
            <CheckCircle2 className="w-12 h-12 mb-4" style={{ color: '#CF3918' }} />
            <h4 className="text-xl font-bold mb-3" style={{ color: '#F5F5F5' }}>
              Scale Operations
            </h4>
            <p style={{ color: 'rgba(245, 245, 245, 0.85)' }}>
              Handle increasing trade volumes without proportional resource increases
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChallengeSection;