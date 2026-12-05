import HealthcareAI from './HealthcareAI.astro';
import Recommendations from './Recommendations.astro';
import FlashAttention3 from './FlashAttention3.astro';
import LLMReasoners from './LLMReasoners.astro';
import Ransomware from './Ransomware.astro';
import ElectiveManagement from './ElectiveManagement.astro';
import CudaLLMPerf from './CudaLLMPerf.astro';
import Chipboost from './Chipboost.astro';
import MarketMaker from './MarketMaker.astro';
import CityWallet from './CityWallet.astro';

// Keyed by project file name (without .md).
export const diagrams: Record<string, any> = {
  healthcareai: HealthcareAI,
  'recommendation-platform': Recommendations,
  'flashattention-3': FlashAttention3,
  'llm-reasoners': LLMReasoners,
  ransomware: Ransomware,
  'elective-management-system': ElectiveManagement,
  'cuda-llm-perf': CudaLLMPerf,
  chipboost: Chipboost,
  'low-latency-market-maker': MarketMaker,
  citywallet: CityWallet,
};
