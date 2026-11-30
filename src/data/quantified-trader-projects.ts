export interface QuantifiedTraderProject {
  id: number
  name: string
  year: string
  description: string
  technologies: string[]
  link: string
  region: 'Euronext' | 'HKEX' | 'JPX' | 'SSE' | 'India' | 'US'
}

const projects: Omit<QuantifiedTraderProject, 'id'>[] = [
  {
    name: 'Betting Against Beta on Euronext Large Caps',
    year: '2026',
    region: 'Euronext',
    description:
      'Long low-beta and short high-beta Euronext names, each leg levered toward unit beta with a cap of 2.5, measured against the EURO STOXX 50.',
    technologies: ['Paris', 'Amsterdam', 'Brussels', 'Milan', '252-day beta', 'leverage cap 2.5'],
    link: 'https://quantifiedtrader.com/projects/euronext-betting-against-beta',
  },
  {
    name: 'Factor Momentum in Pan-European Large Caps',
    year: '2026',
    region: 'Euronext',
    description:
      'Momentum and size factors built from Paris, Amsterdam, Brussels, and Milan large caps, then timed by their own trailing twelve-month return.',
    technologies: ['Euronext constituents', 'MOM and SMB', '12-month factor timing'],
    link: 'https://quantifiedtrader.com/projects/euronext-factor-momentum',
  },
  {
    name: 'Variance Risk Premium on EURO STOXX 50',
    year: '2026',
    region: 'Euronext',
    description:
      'VSTOXX implied variance minus EURO STOXX 50 realised variance, the slope onto next-month index returns, and a long-index rule that is on only when the premium is positive.',
    technologies: ['EURO STOXX 50', 'VSTOXX', 'realised variance', 'sign rule'],
    link: 'https://quantifiedtrader.com/projects/euronext-volatility-risk-premium',
  },
  {
    name: 'One-Month Reversal on Hang Seng Constituents',
    year: '2026',
    region: 'HKEX',
    description:
      "Jegadeesh one-month reversal on Hang Seng constituents: long last month's bottom quintile, short the top quintile, with a 20 bp turnover haircut.",
    technologies: ['HKEX constituents', 'prior-month quintiles', 'loser minus winner', '20 bps'],
    link: 'https://quantifiedtrader.com/projects/hongkong-short-term-reversal',
  },
  {
    name: 'Equity Carry on Hang Seng Constituents',
    year: '2026',
    region: 'HKEX',
    description:
      'Long-high versus short-low trailing dividend carry on Hong Kong listings. Carry is twelve months of cash dividends divided by price, rebalanced monthly.',
    technologies: ['HKEX constituents', 'trailing dividends', 'tercile long-short', '15 bps'],
    link: 'https://quantifiedtrader.com/projects/hongkong-equity-carry',
  },
  {
    name: 'Distance Pairs on Tokyo Large Caps',
    year: '2026',
    region: 'JPX',
    description:
      'Gatev–Goetzmann–Rouwenhorst distance pairs on Tokyo large caps: 12-month formation, 6-month trading, up to eight disjoint pairs, and a z-score entry at 2.',
    technologies: ['TSE constituents', 'formation SSD', 'z-score ±2', '5 bps per leg'],
    link: 'https://quantifiedtrader.com/projects/japan-distance-pairs',
  },
  {
    name: 'Overnight versus Intraday Returns on the Tokyo Stock Exchange',
    year: '2026',
    region: 'JPX',
    description:
      'Equal-weight split of the Tokyo session into close-to-open and open-to-close returns for Nikkei large caps, with Newey–West tests and a 1 bp overnight haircut.',
    technologies: ['TSE constituents', 'close-to-open', 'open-to-close', 'Newey–West'],
    link: 'https://quantifiedtrader.com/projects/japan-overnight-intraday',
  },
  {
    name: 'Time-Series Momentum on Shanghai Indices and ETFs',
    year: '2026',
    region: 'SSE',
    description:
      'Moskowitz–Ooi–Pedersen time-series momentum on Shanghai indices and SSE-listed equity, bond, and gold ETFs, scaled by trailing volatility and charged 5 bps of turnover.',
    technologies: ['SSE indices', '12-1 sign', 'vol scaling', 'gold and Treasury ETFs'],
    link: 'https://quantifiedtrader.com/projects/china-time-series-momentum',
  },
  {
    name: 'Ledoit–Wolf Covariance Shrinkage on SSE Large Caps',
    year: '2026',
    region: 'SSE',
    description:
      'Monthly long-only minimum-variance portfolios on Shanghai-listed large caps, comparing a Ledoit–Wolf diagonal shrinkage covariance with the sample covariance and with equal weight.',
    technologies: ['SSE constituents', 'diagonal shrinkage', '12% cap', '10 bps'],
    link: 'https://quantifiedtrader.com/projects/china-ledoit-wolf',
  },
  {
    name: 'Nifty 50 Graph-Constrained Portfolio Optimization',
    year: '2026',
    region: 'India',
    description:
      'MST and TMFG networks on Nifty 50 with average-centrality and neighborhood constraints inside mean–variance programs, compared with HRP, HERC, and NCO.',
    technologies: ['MST', 'TMFG', 'Centrality', 'Neighborhood MIP'],
    link: 'https://quantifiedtrader.com/india/graph-portfolio',
  },
  {
    name: 'Detecting Overfitting in Momentum Strategies',
    year: '2026',
    region: 'US',
    description:
      'Multi-stage overfitting diagnostics for S&P 500 J/K/N winners-only momentum: DSR, disparity, sensitivity, block bootstrap, CSCV/PBO, walk-forward CV, and stress-tested selection.',
    technologies: ['J/K/N', 'Deflated Sharpe', 'CSCV/PBO', 'walk-forward', 'stress tests'],
    link: 'https://quantifiedtrader.com/projects/momentum-overfitting-framework',
  },
  {
    name: 'US Equity vs US Multi-Asset Risk-Adjusted Study',
    year: '2026',
    region: 'US',
    description:
      'Comparative allocation study of US equity-only versus US multi-asset portfolios (stocks, bonds, REITs) with hypothesis testing, frontier diagnostics, and interactive risk-adjusted analytics.',
    technologies: ['US equity', 'US bonds', 'REITs', 'Sharpe tests', 'drawdown tests'],
    link: 'https://quantifiedtrader.com/projects/global-us-multi-asset',
  },
  {
    name: 'India Six-Factor Premia, Attribution & Regime Analysis',
    year: '2026',
    region: 'India',
    description:
      'Six-factor study of Indian equities: long-run premia, Nifty style-index regressions, momentum crash risk, mutual-fund attribution, and whether quality pays in downturns — with interactive charts.',
    technologies: ['FF6', 'Nifty indices', 'Fund attribution'],
    link: 'https://quantifiedtrader.com/india/factor-analysis',
  },
  {
    name: 'Momentum Cadence and Portfolio Design in Indian Equities',
    year: '2026',
    region: 'India',
    description:
      'A systematic grid study of long-only 12-1 momentum on Indian equities: how rebalance interval, universe breadth, holdings count, and weighting scheme interact — with overlapping portfolios, transaction costs, and six-factor attribution.',
    technologies: ['12-1 momentum', '144 configurations', 'net of costs'],
    link: 'https://quantifiedtrader.com/india/momentum-rebalancing',
  },
  {
    name: 'NIFTY 50 Seasonal Analysis by Industry & SARIMA',
    year: '2026',
    region: 'India',
    description:
      'Report on NIFTY 50 calendar seasonality by industry: equal-weight sector baskets, cyclical vs defensive cycle spreads, benchmark-relative correlation, and SARIMA index diagnostics with full mathematical framework.',
    technologies: ['Sector baskets', 'Industry cycle', 'SARIMA'],
    link: 'https://quantifiedtrader.com/india/seasonal-analysis',
  },
  {
    name: 'Nifty 50 Value-Momentum-Size Long-Short Strategy',
    year: '2026',
    region: 'India',
    description:
      'Nifty 50 Value, Momentum, and Size: Fama–MacBeth premia, IC/IR, and a 20%/20% long–short backtest on NSE data via yfinance — with interactive performance charts.',
    technologies: ['Nifty 50', 'Fama–MacBeth', 'L/S'],
    link: 'https://quantifiedtrader.com/india/multi-factor-backtest',
  },
  {
    name: 'Nifty 50 Alpha101 Selection & Composite Factor Research',
    year: '2026',
    region: 'India',
    description:
      'Formulaic alphas on Nifty 50: cross-sectional cleaning, IC screening, linear and machine-learning composites, and quintile backtests — full research report with interactive charts.',
    technologies: ['Alpha101', 'IC', 'L/S quintiles'],
    link: 'https://quantifiedtrader.com/india/alpha101-selection',
  },
  {
    name: 'Nifty 50 Multi-Factor Risk Model & Sector-Neutral Optimization',
    year: '2026',
    region: 'India',
    description:
      'Research report: daily style and sector risk factors on Nifty 50, rolling WLS covariance, and monthly sector-neutral long-only optimization with turnover costs.',
    technologies: ['Risk model', 'Optimization', 'Backtest'],
    link: 'https://quantifiedtrader.com/india/risk-portfolio',
  },
  {
    name: 'Nifty 50 Discounted Cash Flow Valuation',
    year: '2026',
    region: 'India',
    description:
      'Discounted cash flow valuation for every Nifty 50 name: shared India macro assumptions, WACC, terminal value, and model upside versus market price.',
    technologies: ['DCF', 'WACC', 'FCFF', 'Nifty 50'],
    link: 'https://quantifiedtrader.com/india/dcf-valuation',
  },
  {
    name: 'Nifty 50 ML-Enhanced Portfolio Optimization',
    year: '2026',
    region: 'India',
    description:
      'Mean-variance and machine-learning return views blended via Black-Litterman on Nifty 50: walk-forward backtest versus cap-weight and the index, with sector allocation and cross-sectional signals.',
    technologies: ['MVO', 'XGBoost', 'Black-Litterman'],
    link: 'https://quantifiedtrader.com/india/portfolio-optimization',
  },
  {
    name: 'Cross-section shrinkage lab (ETF panel)',
    year: '2026',
    region: 'US',
    description:
      'Yahoo Finance ETF panel: PCA spectrum, cross-sectional R² vs K, pseudo-OOS folds, ridge diagnostics. JSON from npm run data:shrinking-cross-section.',
    technologies: ['Python', 'Recharts', 'PCA', 'shrinkage', 'cross-sectional R²'],
    link: 'https://quantifiedtrader.com/projects/shrinking-cross-section-study',
  },
  {
    name: 'Portfolio Stress Lab',
    year: '2026',
    region: 'US',
    description:
      'Institutional portfolio stress laboratory: historical crisis replay, univariate and compound parametric shocks, historical/parametric/Monte Carlo tail risk, Fully Flexible Probability reweighting, forward GARCH simulation, and cross-study tail-risk attribution.',
    technologies: ['Crisis replay', 'compound stress', 'VaR/ES suite', 'FFP reweighting', 'regime correlation'],
    link: 'https://quantifiedtrader.com/projects/portfolio-stress-lab',
  },
  {
    name: 'Emerging Markets Fundamental Portfolio',
    year: '2026',
    region: 'US',
    description:
      'Multi-country EM equity framework: value/quality/risk/stability composite scoring, country–sector neutralization, constrained mean-variance optimization, correlation analytics, quintile monotonicity, and quarterly backtests vs EEM.',
    technologies: ['EM fundamentals', 'MVO', 'correlation matrix', 'hypothesis tests', 'quintile analysis'],
    link: 'https://quantifiedtrader.com/projects/em-fundamental-portfolio',
  },
  {
    name: 'Market Homogeneity from Correlation Networks',
    year: '2026',
    region: 'US',
    description:
      'Empirical US study of market-wide co-movement: monthly homogeneity index from correlation networks, regime analysis, SPY conditioning, and interactive network graphs.',
    technologies: ['Correlation networks', 'homogeneity index', 'regime analysis', 'SPY overlay', 'network graphs'],
    link: 'https://quantifiedtrader.com/projects/us-homogeneity-index',
  },
  {
    name: 'Global Capital Flow Intelligence System',
    year: '2026',
    region: 'US',
    description:
      'Multi-asset framework inferring global capital allocation from Yahoo Finance ETFs: eight flow engines, composite scores, regime detection, correlation networks, and flow-based portfolio backtests.',
    technologies: ['Capital flow inference', '8 analytical layers', 'regime detection', 'flow portfolios', 'hypothesis tests'],
    link: 'https://quantifiedtrader.com/projects/global-capital-flow',
  },
  {
    name: 'Global Multi-Asset Portfolio for the Next Decade',
    year: '2026',
    region: 'US',
    description:
      'Institutional-style strategic asset allocation across 50+ global ETFs: eight frameworks from 60/40 to risk parity and max Sharpe, with factor attribution, regime splits, Monte Carlo paths, and crisis stress replay.',
    technologies: ['Global ETFs', '60/40 vs diversified', 'risk parity', 'hypothesis tests', 'Monte Carlo'],
    link: 'https://quantifiedtrader.com/projects/global-multi-asset-portfolio',
  },
  {
    name: 'Climate BMG Factor Lab',
    year: '2026',
    region: 'US',
    description:
      'Market-implied carbon risk: six nested factor models (CAPM through Carhart+BMG) on 30 US stocks with live Ken French factors and XOP−SMOG BMG from yfinance.',
    technologies: ['BMG factor', 'climate beta', 'sector exposure', 'Carhart+BMG OLS'],
    link: 'https://quantifiedtrader.com/projects/climate-bmg-factor',
  },
  {
    name: 'CAPM vs Fama–French vs Carhart',
    year: '2026',
    region: 'US',
    description:
      'Goncharov (2023) replication: CAPM, FF3, and Carhart four-factor OLS on 30 US stocks (2018–2021) with Ken French factors.',
    technologies: ['CAPM', 'FF3', 'Carhart', 'adjusted R²', 'RSE tests'],
    link: 'https://quantifiedtrader.com/projects/capm-ff-carhart',
  },
  {
    name: 'US IV Asset Pricing Lab',
    year: '2026',
    region: 'US',
    description:
      'Jegadeesh-style IV asset pricing on US stocks: split-sample betas, Dimson adjustment, OLS vs. IV Fama–MacBeth premia (CAPM–FF5) with characteristic controls.',
    technologies: ['IV', 'EIV bias', 'Ken French', 'individual stocks'],
    link: 'https://quantifiedtrader.com/projects/us-iv-asset-pricing',
  },
  {
    name: 'Smart Beta: Factor-Tilted Portfolio Construction',
    year: '2026',
    region: 'US',
    description:
      'One-year rolling study on a sector-balanced U.S. equity panel: equal weight, min variance, value tilt, and value–momentum blend with full risk and factor analytics.',
    technologies: ['Factor models', 'portfolio construction', 'risk analytics'],
    link: 'https://quantifiedtrader.com/projects/smart-beta-strategy',
  },
  {
    name: 'US Monte Carlo Portfolio Simulation (GARCH)',
    year: '2026',
    region: 'US',
    description:
      'Multi-asset Monte Carlo paths with GARCH(1,1) volatility, Student-t shocks, and correlated residuals. Default 50/50 S&P 500 and Dow Jones vs realized performance.',
    technologies: ['GARCH', 'Student-t', 'VaR/CVaR', 'US indices'],
    link: 'https://quantifiedtrader.com/projects/us-mc-investem',
  },
  {
    name: 'US ML-Enhanced Portfolio Optimization',
    year: '2026',
    region: 'US',
    description:
      'ML-enhanced portfolio optimization on a 30-stock US panel: quarterly walk-forward backtests using mean-variance (MVO) with XGBoost return forecasts blended via Black-Litterman, evaluated against SPY with return, risk, and SPY-relative analytics.',
    technologies: ['MVO', 'XGBoost', 'Black-Litterman', 'SPY-relative risk', 'VaR/CVaR', 'Sector allocation'],
    link: 'https://quantifiedtrader.com/projects/us-mlpo',
  },
  {
    name: 'Optimal Portfolio Rebalancing via Dynamic Programming',
    year: '2026',
    region: 'US',
    description:
      'Sun et al. (MIT) optimal rebalancing on S&P 500 GICS sector sleeves — certainty-equivalent tracking error, Bellman partial rebalancing, and Monte Carlo comparison versus calendar and tolerance-band policies.',
    technologies: ['Bellman DP', 'certainty equivalent', 'partial λ-rebalance', 'sector ETFs'],
    link: 'https://quantifiedtrader.com/projects/us-dp-rebalancing',
  },
  {
    name: 'Momentum Rebalance Frequency Study',
    year: '2026',
    region: 'US',
    description:
      '12-1 momentum on US large caps across semi-annual, quarterly, monthly, and weekly rebalance cadences — turnover, net Sharpe, and implementation efficiency.',
    technologies: ['12-1 momentum', 'semi-annual', 'quarterly', 'monthly', 'weekly', 'turnover', 'cost scenarios'],
    link: 'https://quantifiedtrader.com/projects/momentum-rebalance-frequency',
  },
  {
    name: 'Cross-Sectional 12-1 Momentum in S&P 500',
    year: '2026',
    region: 'US',
    description:
      'Jegadeesh-Titman 12-1 momentum on US large caps: alpha persistence, regime dependence, crash risk, vol-managed overlays, factor decomposition, and ML crash prediction.',
    technologies: ['yfinance', 'decile sorts', 'CAPM/FF/Carhart', 'regime', 'ML crashes'],
    link: 'https://quantifiedtrader.com/projects/us-momentum-12-1',
  },
  {
    name: 'Calendar Effects in US GICS Sector ETFs',
    year: '2026',
    region: 'US',
    description:
      'Empirical seasonality framework for eleven SPDR GICS sector ETFs vs SPY: calendar-month averages, cyclical vs defensive dispersion, benchmark-relative rotation, and exploratory inference.',
    technologies: ['yfinance', 'SPDR sector ETFs', 'calendar seasonality', 't-tests'],
    link: 'https://quantifiedtrader.com/projects/sector-seasonality-analysis',
  },
  {
    name: 'US Multi-Factor Risk & Return Model',
    year: '2026',
    region: 'US',
    description:
      'Value, Quality, and Momentum on a US large-cap panel with nonlinear spec tests, IC/quintile diagnostics, and return attribution.',
    technologies: ['Panel OLS', 'model selection', 'IC', 'quintiles', 'attribution'],
    link: 'https://quantifiedtrader.com/projects/us-factor-model',
  },
  {
    name: 'Fama–French Factor Lab',
    year: '2026',
    region: 'US',
    description:
      'Unified factor dashboard: US FF5 and Carhart momentum, multi-asset ETF panel, international sleeve comparison, volatility regimes, risk budgeting, sleeve attribution, SPY research grid, and q-factor extension notes. Refreshed from Ken French + yfinance.',
    technologies: ['Python', 'pandas', 'linear factor models', 'Ken French data', 'yfinance'],
    link: 'https://quantifiedtrader.com/projects/fama-french-factor-lab',
  },
  {
    name: 'Yield Curve Intelligence',
    year: '2026',
    region: 'US',
    description:
      'Yield-curve research project built from yfinance market data: Nelson-Siegel fitting, slope/inversion diagnostics, and regime-aware risk context.',
    technologies: ['Python', 'yfinance', 'Nelson-Siegel', 'macro risk signals'],
    link: 'https://quantifiedtrader.com/projects/yield-curve-intelligence',
  },
  {
    name: 'Stock Sentiment Tracker',
    year: '2025',
    region: 'US',
    description:
      'US equity sentiment tracker using VADER lexical analysis on financial news headlines. Tracks prices, sentiment scores, and correlations for S&P 500 stocks. Updated daily.',
    technologies: ['Python', 'VADER', 'NLP', 'financial news APIs'],
    link: 'https://quantifiedtrader.com/projects/stock-sentiment-tracker',
  },
  {
    name: 'Market Regime Detection Using Gaussian Models',
    year: '2025',
    region: 'US',
    description:
      'Comprehensive market regime identification across 21 global indices using Gaussian Mixture Models (GMM) and Greedy Gaussian Segmentation (GSS). Detects bull, bear, and transition regimes for adaptive portfolio management.',
    technologies: ['Python', 'GMM', 'GSS', 'regime detection'],
    link: 'https://quantifiedtrader.com/projects/market-regime-detection',
  },
  {
    name: 'Fundamental Stock Analysis',
    year: '2026',
    region: 'US',
    description:
      'US large-cap fundamental analytics dashboard with deep cross-sectional ranking, distribution diagnostics, sector structure, risk/return mapping, and multi-factor composite interpretation.',
    technologies: ['Python', 'fundamental screening', 'interactive charts'],
    link: 'https://quantifiedtrader.com/projects/fundamental-stock-analysis',
  },
  {
    name: 'Optimal Execution with RL Agent (DQN)',
    year: '2026',
    region: 'US',
    description:
      'Deep Q-Learning execution agent for slicing large orders under microstructure-style market impact. Compared against TWAP, passive, aggressive, and random baselines.',
    technologies: ['Python', 'Gymnasium', 'Stable-Baselines3', 'execution simulation'],
    link: 'https://quantifiedtrader.com/projects/optimal-execution-rl-agent',
  },
  {
    name: 'Statistical Analysis of Trading Strategies',
    year: '2026',
    region: 'US',
    description:
      "Research guide to rigorous backtesting, overfitting detection, and data-snooping correction — White's RC, Hansen SPA, PBO, CPCV, DSR, and Monte Carlo validation.",
    technologies: ['Research', 'statistical validation', 'backtesting methodology'],
    link: 'https://quantifiedtrader.com/projects/statistical-analysis-trading-strategies',
  },
  {
    name: 'Adaptive Portfolio Strategies: Sequential Allocation Methods',
    year: '2025',
    region: 'US',
    description:
      'Comprehensive analysis of 14 sequential portfolio allocation strategies on diversified ETF portfolio. Includes momentum-based, reversion-based, and pattern-learning approaches with transaction cost analysis.',
    technologies: ['Python', 'sequential optimization', 'backtesting'],
    link: 'https://quantifiedtrader.com/projects/adaptive-portfolio-strategies',
  },
  {
    name: 'Relative Rotation Graph (RRG) — US Equity',
    year: '2025',
    region: 'US',
    description: 'Dynamic RRG for US stocks vs S&P 500. JdK RS-Ratio and RS-Momentum with animation.',
    technologies: ['Python', 'yfinance', 'Recharts'],
    link: 'https://quantifiedtrader.com/projects/rrg-us-equity',
  },
  {
    name: 'Diversified Stock Portfolio Using Clustering Analysis',
    year: '2024',
    region: 'US',
    description:
      'S&P 500 portfolio construction using K-means clustering on risk/return features (correlation, beta, returns, volatility, Sharpe ratio). Backtested vs index.',
    technologies: ['Python', 'K-means', 'backtesting'],
    link: 'https://quantifiedtrader.com/projects/diversified-stock-portfolio-clustering',
  },
  {
    name: 'Risk Reports & Stop / Take-Profit Analysis',
    year: '2026',
    region: 'US',
    description:
      'Interactive risk–return maps for 71 equity index strategies and 54 options ETF backtests, plus a stop-loss / take-profit sensitivity lab on ^GSPC.',
    technologies: ['Recharts', 'backtest aggregation', 'SL/TP experiment'],
    link: 'https://quantifiedtrader.com/projects/risk-reports-stop-take-profit',
  },
  {
    name: 'Hierarchical PCA and Modeling Asset Correlations',
    year: '2026',
    region: 'US',
    description:
      'Dynamic clustering with Hierarchical PCA for sector-based equity portfolio management: statistical sign-pattern clusters and K-means on PCA loadings, following Avellaneda and Serur (2020).',
    technologies: ['HPCA', 'statistical clustering', 'K-means', 'Avellaneda & Serur (2020)'],
    link: 'https://quantifiedtrader.com/projects/hierarchical-pca-asset-correlations',
  },
]

export const quantifiedTraderProjects: QuantifiedTraderProject[] = projects.map((project, index) => ({
  ...project,
  id: index + 1,
}))
