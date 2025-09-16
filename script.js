// Tab System and Interactive Features
class MarketAnalysisApp {
    constructor() {
        this.currentTab = 'swot';
        this.init();
    }

    init() {
        this.setupTabSystem();
        this.setupSmoothScrolling();
        this.setupMobileNavigation();
        this.loadTabContent();
        this.setupFormHandling();
        this.setupDownloadTracking();
    }

    setupTabSystem() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tabId = e.target.getAttribute('data-tab');
                this.switchTab(tabId);
            });
        });
    }

    switchTab(tabId) {
        // Remove active class from all tabs and contents
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

        // Add active class to selected tab and content
        document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
        document.getElementById(tabId).classList.add('active');

        this.currentTab = tabId;
        this.loadTabContent(tabId);
    }

    loadTabContent(tabId = null) {
        const tab = tabId || this.currentTab;
        
        switch(tab) {
            case 'financial':
                this.loadFinancialAnalysis();
                break;
            case 'competitive':
                this.loadCompetitiveLandscape();
                break;
            case 'segmentation':
                this.loadMarketSegmentation();
                break;
            case 'regional':
                this.loadRegionalMarkets();
                break;
            case 'technology':
                this.loadTechnologyTrends();
                break;
        }
    }

    loadFinancialAnalysis() {
        const content = document.getElementById('financial');
        if (content.querySelector('.loading-placeholder')) {
            content.innerHTML = `
                <h3>Financial Analysis & Investment Metrics</h3>
                
                <div class="financial-overview">
                    <div class="metric-cards">
                        <div class="metric-card">
                            <div class="metric-value">30-50%</div>
                            <div class="metric-label">Gross Margins</div>
                            <div class="metric-detail">Industry leaders maintain healthy margins</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-value">$10-20</div>
                            <div class="metric-label">Insert Price Range</div>
                            <div class="metric-detail">Standard carbide inserts list price</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-value">48%</div>
                            <div class="metric-label">Raw Material Cost</div>
                            <div class="metric-detail">Tungsten & cobalt cost impact</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-value">15%+</div>
                            <div class="metric-label">EBITDA Margins</div>
                            <div class="metric-detail">Top-tier companies achieve</div>
                        </div>
                    </div>
                </div>

                <div class="financial-sections">
                    <div class="financial-section">
                        <h4><i class="fas fa-calculator"></i> Unit Economics</h4>
                        <div class="economics-breakdown">
                            <div class="cost-structure">
                                <h5>Cost Structure Breakdown</h5>
                                <div class="cost-bar">
                                    <div class="cost-segment materials" style="width: 48%">
                                        <span>Raw Materials 48%</span>
                                    </div>
                                    <div class="cost-segment labor" style="width: 27%">
                                        <span>Labor 27%</span>
                                    </div>
                                    <div class="cost-segment overhead" style="width: 25%">
                                        <span>Overhead 25%</span>
                                    </div>
                                </div>
                            </div>
                            <div class="pricing-model">
                                <h5>Pricing Model</h5>
                                <ul>
                                    <li><strong>List Price:</strong> $10-20 per standard insert</li>
                                    <li><strong>Distributor Discount:</strong> 40-60% off list</li>
                                    <li><strong>Large Customer Discount:</strong> 20-30% off list</li>
                                    <li><strong>Premium Products:</strong> CBN/PCD $50-200 per insert</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="financial-section">
                        <h4><i class="fas fa-chart-line"></i> Profitability Drivers</h4>
                        <div class="profitability-grid">
                            <div class="driver">
                                <strong>Premium Positioning</strong>
                                <p>Advanced grades command 20-30% price premium over standard products</p>
                            </div>
                            <div class="driver">
                                <strong>Volume Leverage</strong>
                                <p>Economies of scale in manufacturing and R&D amortization</p>
                            </div>
                            <div class="driver">
                                <strong>Mix Optimization</strong>
                                <p>Super-hard materials (CBN/PCD) offer 5-10x higher margins</p>
                            </div>
                            <div class="driver">
                                <strong>Vertical Integration</strong>
                                <p>Raw material control provides cost stability and margin protection</p>
                            </div>
                        </div>
                    </div>

                    <div class="financial-section">
                        <h4><i class="fas fa-coins"></i> Investment Considerations</h4>
                        <div class="investment-metrics">
                            <div class="investment-category">
                                <h5>Capital Requirements</h5>
                                <ul>
                                    <li>R&D Investment: 3-5% of revenue annually</li>
                                    <li>Manufacturing CapEx: High for sintering and coating equipment</li>
                                    <li>Working Capital: Significant inventory requirements</li>
                                    <li>Market Entry: $50-100M for meaningful scale</li>
                                </ul>
                            </div>
                            <div class="investment-category">
                                <h5>Return Metrics</h5>
                                <ul>
                                    <li>Industry Leaders: 15%+ EBITDA margins</li>
                                    <li>Cash Generation: Strong from consumable model</li>
                                    <li>ROE: Top players achieve 15-20%</li>
                                    <li>Payback Period: 3-5 years for new facilities</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="financial-section sensitivity-analysis">
                        <h4><i class="fas fa-thermometer-half"></i> Sensitivity Analysis</h4>
                        <div class="sensitivity-table">
                            <h5>Impact of Key Variables on Margins</h5>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Variable</th>
                                        <th>Change</th>
                                        <th>Margin Impact</th>
                                        <th>Mitigation</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Tungsten Price</td>
                                        <td>+10%</td>
                                        <td>-5 points</td>
                                        <td>Recycling, hedging</td>
                                    </tr>
                                    <tr>
                                        <td>Cobalt Price</td>
                                        <td>+50%</td>
                                        <td>-2 points</td>
                                        <td>Alternative binders</td>
                                    </tr>
                                    <tr>
                                        <td>Volume</td>
                                        <td>-15%</td>
                                        <td>-3 points</td>
                                        <td>Cost flexibility</td>
                                    </tr>
                                    <tr>
                                        <td>Price Competition</td>
                                        <td>-5%</td>
                                        <td>-5 points</td>
                                        <td>Value differentiation</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    loadCompetitiveLandscape() {
        const content = document.getElementById('competitive');
        if (content.querySelector('.loading-placeholder')) {
            content.innerHTML = `
                <h3>Competitive Landscape & Market Leaders</h3>
                
                <div class="competitive-overview">
                    <div class="market-share-chart">
                        <h4>Global Market Share Leaders</h4>
                        <div class="share-bars">
                            <div class="share-bar">
                                <div class="company-name">Sandvik Group</div>
                                <div class="share-visual">
                                    <div class="share-fill" style="width: 20%"></div>
                                    <span class="share-percent">~20%</span>
                                </div>
                            </div>
                            <div class="share-bar">
                                <div class="company-name">Kennametal</div>
                                <div class="share-visual">
                                    <div class="share-fill" style="width: 15%"></div>
                                    <span class="share-percent">~15%</span>
                                </div>
                            </div>
                            <div class="share-bar">
                                <div class="company-name">IMC Group</div>
                                <div class="share-visual">
                                    <div class="share-fill" style="width: 12%"></div>
                                    <span class="share-percent">~12%</span>
                                </div>
                            </div>
                            <div class="share-bar">
                                <div class="company-name">Mitsubishi Materials</div>
                                <div class="share-visual">
                                    <div class="share-fill" style="width: 8%"></div>
                                    <span class="share-percent">~8%</span>
                                </div>
                            </div>
                            <div class="share-bar">
                                <div class="company-name">Others</div>
                                <div class="share-visual">
                                    <div class="share-fill" style="width: 45%"></div>
                                    <span class="share-percent">~45%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="competitor-tiers">
                    <div class="tier tier-1">
                        <h4><i class="fas fa-crown"></i> Tier 1: Premium Leaders</h4>
                        <div class="competitors-grid">
                            <div class="competitor-card">
                                <h5>Sandvik Group</h5>
                                <div class="competitor-details">
                                    <p><strong>Market Position:</strong> Global leader, premium positioning</p>
                                    <p><strong>Key Strengths:</strong> R&D excellence, brand recognition</p>
                                    <p><strong>Revenue:</strong> ~$4.5B cutting tools division</p>
                                    <p><strong>Geographic Focus:</strong> Global, strong in Europe/Americas</p>
                                </div>
                            </div>
                            <div class="competitor-card">
                                <h5>IMC Group (Iscar)</h5>
                                <div class="competitor-details">
                                    <p><strong>Market Position:</strong> Innovation leader, Berkshire owned</p>
                                    <p><strong>Key Strengths:</strong> Product development, customer focus</p>
                                    <p><strong>Revenue:</strong> ~$4.0B total revenue</p>
                                    <p><strong>Geographic Focus:</strong> Global expansion from Israel base</p>
                                </div>
                            </div>
                            <div class="competitor-card">
                                <h5>Kennametal</h5>
                                <div class="competitor-details">
                                    <p><strong>Market Position:</strong> Strong North American presence</p>
                                    <p><strong>Key Strengths:</strong> Distribution relationships</p>
                                    <p><strong>Revenue:</strong> ~$2.0B metal cutting segment</p>
                                    <p><strong>Geographic Focus:</strong> Americas-centric, expanding globally</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="tier tier-2">
                        <h4><i class="fas fa-medal"></i> Tier 2: Strong Regional Players</h4>
                        <div class="competitors-grid">
                            <div class="competitor-card">
                                <h5>Mitsubishi Materials</h5>
                                <div class="competitor-details">
                                    <p><strong>Specialization:</strong> CVD coatings, automotive focus</p>
                                    <p><strong>Regional Strength:</strong> Asia-Pacific dominance</p>
                                </div>
                            </div>
                            <div class="competitor-card">
                                <h5>Sumitomo Electric</h5>
                                <div class="competitor-details">
                                    <p><strong>Specialization:</strong> CBN/PCD super-hard materials</p>
                                    <p><strong>Revenue:</strong> ~$0.8B hardmetal division</p>
                                </div>
                            </div>
                            <div class="competitor-card">
                                <h5>Ceratizit Group</h5>
                                <div class="competitor-details">
                                    <p><strong>Position:</strong> European focus, value positioning</p>
                                    <p><strong>Advantage:</strong> Vertical integration via Plansee</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="competitive-dynamics">
                        <h4><i class="fas fa-chess"></i> Competitive Dynamics</h4>
                        <div class="dynamics-grid">
                            <div class="dynamic-factor">
                                <h5>Differentiation Factors</h5>
                                <ul>
                                    <li>R&D capabilities and patent portfolios</li>
                                    <li>Application engineering support</li>
                                    <li>Advanced coating technologies</li>
                                    <li>Global manufacturing and distribution</li>
                                </ul>
                            </div>
                            <div class="dynamic-factor">
                                <h5>Channel Strategies</h5>
                                <ul>
                                    <li>Direct sales: 50% (large accounts)</li>
                                    <li>Distribution: 50% (SME market)</li>
                                    <li>E-commerce growth in commodity segments</li>
                                    <li>OEM partnerships for machine bundling</li>
                                </ul>
                            </div>
                            <div class="dynamic-factor">
                                <h5>Price Competition</h5>
                                <ul>
                                    <li>Value-based selling dominates premium tier</li>
                                    <li>Chinese competitors pressuring mid-tier</li>
                                    <li>Historical 1-2% annual price erosion</li>
                                    <li>Innovation cycles reset pricing power</li>
                                </ul>
                            </div>
                            <div class="dynamic-factor">
                                <h5>Market Entry Barriers</h5>
                                <ul>
                                    <li>High technical expertise requirements</li>
                                    <li>Significant R&D and capital investment</li>
                                    <li>Customer qualification time (6-24 months)</li>
                                    <li>Established distribution relationships</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    loadMarketSegmentation() {
        const content = document.getElementById('segmentation');
        if (content.querySelector('.loading-placeholder')) {
            content.innerHTML = `
                <h3>Market Segmentation Analysis</h3>
                
                <div class="segmentation-overview">
                    <div class="segment-tabs">
                        <button class="segment-tab active" data-segment="application">By Application</button>
                        <button class="segment-tab" data-segment="industry">By Industry</button>
                        <button class="segment-tab" data-segment="material">By Material</button>
                        <button class="segment-tab" data-segment="geography">By Geography</button>
                    </div>
                </div>

                <div class="segment-content">
                    <div class="segment-panel active" id="application-panel">
                        <h4>Segmentation by Application</h4>
                        <div class="application-segments">
                            <div class="segment-card">
                                <div class="segment-header">
                                    <h5>Turning Inserts</h5>
                                    <span class="segment-share">40-45%</span>
                                </div>
                                <div class="segment-details">
                                    <p><strong>Applications:</strong> Lathe operations, OD/ID turning, facing</p>
                                    <p><strong>Growth:</strong> Mature but stable, ~4% CAGR</p>
                                    <p><strong>Key Drivers:</strong> Automotive shafts, aerospace components</p>
                                    <p><strong>Innovation Focus:</strong> Universal chipbreakers, hard turning grades</p>
                                </div>
                            </div>
                            
                            <div class="segment-card">
                                <div class="segment-header">
                                    <h5>Milling Inserts</h5>
                                    <span class="segment-share">25-30%</span>
                                </div>
                                <div class="segment-details">
                                    <p><strong>Applications:</strong> Face milling, shoulder milling, profiling</p>
                                    <p><strong>Growth:</strong> Strong growth, ~5% CAGR</p>
                                    <p><strong>Key Drivers:</strong> Aerospace demand, high-feed techniques</p>
                                    <p><strong>Innovation Focus:</strong> Wiper geometries, octagonal inserts</p>
                                </div>
                            </div>
                            
                            <div class="segment-card">
                                <div class="segment-header">
                                    <h5>Drilling Inserts</h5>
                                    <span class="segment-share">10-15%</span>
                                </div>
                                <div class="segment-details">
                                    <p><strong>Applications:</strong> Indexable drills, boring operations</p>
                                    <p><strong>Growth:</strong> Moderate, ~4-5% CAGR</p>
                                    <p><strong>Key Drivers:</strong> Large diameter holes, deep drilling</p>
                                    <p><strong>Competition:</strong> Solid carbide drills for smaller sizes</p>
                                </div>
                            </div>
                            
                            <div class="segment-card">
                                <div class="segment-header">
                                    <h5>Threading & Other</h5>
                                    <span class="segment-share">15-20%</span>
                                </div>
                                <div class="segment-details">
                                    <p><strong>Applications:</strong> Threading, grooving, parting operations</p>
                                    <p><strong>Growth:</strong> Stable, ~3-4% CAGR</p>
                                    <p><strong>Key Drivers:</strong> Oil & gas threading, precision grooving</p>
                                    <p><strong>Specialization:</strong> High-precision, low-volume applications</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="segment-panel" id="industry-panel">
                        <h4>Segmentation by End Industry</h4>
                        <div class="industry-chart">
                            <div class="industry-segments">
                                <div class="industry-segment automotive">
                                    <div class="segment-visual" style="height: 30%">
                                        <span class="segment-label">Automotive<br>25-30%</span>
                                    </div>
                                    <div class="segment-info">
                                        <p><strong>Key Applications:</strong> Engine blocks, transmission components</p>
                                        <p><strong>Risk:</strong> EV transition impact</p>
                                        <p><strong>Opportunity:</strong> Lightweight materials machining</p>
                                    </div>
                                </div>
                                
                                <div class="industry-segment engineering">
                                    <div class="segment-visual" style="height: 25%">
                                        <span class="segment-label">General Engineering<br>20-25%</span>
                                    </div>
                                    <div class="segment-info">
                                        <p><strong>Key Applications:</strong> Machinery, industrial equipment</p>
                                        <p><strong>Growth:</strong> Emerging market industrialization</p>
                                        <p><strong>Channel:</strong> Distributor-heavy segment</p>
                                    </div>
                                </div>
                                
                                <div class="industry-segment aerospace">
                                    <div class="segment-visual" style="height: 15%">
                                        <span class="segment-label">Aerospace<br>10-15%</span>
                                    </div>
                                    <div class="segment-info">
                                        <p><strong>Key Applications:</strong> Turbine components, structural parts</p>
                                        <p><strong>Materials:</strong> Titanium, Inconel, composites</p>
                                        <p><strong>Growth:</strong> High-value, premium tooling</p>
                                    </div>
                                </div>
                                
                                <div class="industry-segment energy">
                                    <div class="segment-visual" style="height: 10%">
                                        <span class="segment-label">Energy & O&G<br>5-10%</span>
                                    </div>
                                    <div class="segment-info">
                                        <p><strong>Key Applications:</strong> Drilling equipment, valves</p>
                                        <p><strong>Cyclicality:</strong> Oil price dependent</p>
                                        <p><strong>Specialization:</strong> Threading tools</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="segment-panel" id="material-panel">
                        <h4>Segmentation by Insert Material</h4>
                        <div class="material-breakdown">
                            <div class="material-pie-chart">
                                <div class="pie-segment carbide" style="--percentage: 80">
                                    <span class="pie-label">Cemented Carbide<br>75-80%</span>
                                </div>
                                <div class="pie-segment ceramic" style="--percentage: 8">
                                    <span class="pie-label">Ceramic<br>5-8%</span>
                                </div>
                                <div class="pie-segment cbn" style="--percentage: 5">
                                    <span class="pie-label">CBN<br>3-5%</span>
                                </div>
                                <div class="pie-segment pcd" style="--percentage: 3">
                                    <span class="pie-label">PCD<br>2-3%</span>
                                </div>
                                <div class="pie-segment others" style="--percentage: 4">
                                    <span class="pie-label">Others<br>4%</span>
                                </div>
                            </div>
                            
                            <div class="material-details">
                                <div class="material-detail">
                                    <h5>Cemented Carbide (Dominant)</h5>
                                    <p>Tungsten carbide with cobalt binder, excellent balance of hardness and toughness</p>
                                    <p><strong>Applications:</strong> Steel, cast iron, stainless steel machining</p>
                                    <p><strong>Growth:</strong> Steady with overall market</p>
                                </div>
                                
                                <div class="material-detail">
                                    <h5>CBN (High Growth)</h5>
                                    <p>Cubic Boron Nitride for hardened steel machining</p>
                                    <p><strong>Applications:</strong> Hard turning, replacing grinding operations</p>
                                    <p><strong>Growth:</strong> 6-8% CAGR, premium pricing</p>
                                </div>
                                
                                <div class="material-detail">
                                    <h5>PCD (Fastest Growing)</h5>
                                    <p>Polycrystalline Diamond for non-ferrous materials</p>
                                    <p><strong>Applications:</strong> Aluminum, composites, abrasive materials</p>
                                    <p><strong>Growth:</strong> 7-9% CAGR, driven by lightweighting trends</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="segment-panel" id="geography-panel">
                        <h4>Geographic Market Distribution</h4>
                        <div class="geographic-segments">
                            <div class="region-card apac">
                                <h5><i class="fas fa-globe-asia"></i> Asia-Pacific (40%)</h5>
                                <div class="region-details">
                                    <p><strong>Key Markets:</strong> China, Japan, India, South Korea</p>
                                    <p><strong>Growth Rate:</strong> Highest at 6-8% CAGR</p>
                                    <p><strong>Drivers:</strong> Manufacturing expansion, infrastructure development</p>
                                    <p><strong>Challenges:</strong> Local competition, price sensitivity</p>
                                </div>
                            </div>
                            
                            <div class="region-card north-america">
                                <h5><i class="fas fa-globe-americas"></i> North America (25%)</h5>
                                <div class="region-details">
                                    <p><strong>Key Markets:</strong> USA, Canada, Mexico</p>
                                    <p><strong>Growth Rate:</strong> Moderate 3-4% CAGR</p>
                                    <p><strong>Drivers:</strong> Aerospace, automotive, reshoring trends</p>
                                    <p><strong>Channel:</strong> Distribution-heavy market</p>
                                </div>
                            </div>
                            
                            <div class="region-card europe">
                                <h5><i class="fas fa-globe-europe"></i> Europe (25%)</h5>
                                <div class="region-details">
                                    <p><strong>Key Markets:</strong> Germany, Italy, France, UK</p>
                                    <p><strong>Growth Rate:</strong> Stable 3-4% CAGR</p>
                                    <p><strong>Drivers:</strong> Premium manufacturing, automotive</p>
                                    <p><strong>Regulatory:</strong> Sustainability requirements increasing</p>
                                </div>
                            </div>
                            
                            <div class="region-card row">
                                <h5><i class="fas fa-globe"></i> Rest of World (10%)</h5>
                                <div class="region-details">
                                    <p><strong>Key Markets:</strong> Brazil, Turkey, Middle East, Africa</p>
                                    <p><strong>Growth Rate:</strong> Variable by region</p>
                                    <p><strong>Opportunity:</strong> Emerging manufacturing hubs</p>
                                    <p><strong>Challenges:</strong> Economic volatility, infrastructure</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            // Add segment tab functionality
            const segmentTabs = content.querySelectorAll('.segment-tab');
            const segmentPanels = content.querySelectorAll('.segment-panel');

            segmentTabs.forEach(tab => {
                tab.addEventListener('click', (e) => {
                    const segment = e.target.getAttribute('data-segment');
                    
                    segmentTabs.forEach(t => t.classList.remove('active'));
                    segmentPanels.forEach(p => p.classList.remove('active'));
                    
                    e.target.classList.add('active');
                    content.querySelector(`#${segment}-panel`).classList.add('active');
                });
            });
        }
    }

    loadRegionalMarkets() {
        const content = document.getElementById('regional');
        if (content.querySelector('.loading-placeholder')) {
            content.innerHTML = `
                <h3>Regional Markets Analysis</h3>
                
                <div class="regional-overview">
                    <div class="world-map-container">
                        <div class="region-stats">
                            <div class="region-stat apac">
                                <h4>Asia-Pacific</h4>
                                <div class="stat-value">40%</div>
                                <div class="stat-growth">+6-8% CAGR</div>
                            </div>
                            <div class="region-stat north-america">
                                <h4>North America</h4>
                                <div class="stat-value">25%</div>
                                <div class="stat-growth">+3-4% CAGR</div>
                            </div>
                            <div class="region-stat europe">
                                <h4>Europe</h4>
                                <div class="stat-value">25%</div>
                                <div class="stat-growth">+3-4% CAGR</div>
                            </div>
                            <div class="region-stat row">
                                <h4>Rest of World</h4>
                                <div class="stat-value">10%</div>
                                <div class="stat-growth">Variable</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="regional-analysis">
                    <div class="region-section asia-pacific">
                        <h4><i class="fas fa-globe-asia"></i> Asia-Pacific: The Growth Engine</h4>
                        <div class="region-content">
                            <div class="region-highlights">
                                <div class="highlight-card">
                                    <h5>Market Dynamics</h5>
                                    <ul>
                                        <li>Largest regional block by volume</li>
                                        <li>China dominates with massive manufacturing base</li>
                                        <li>India emerging as high-growth market</li>
                                        <li>Southeast Asia benefiting from manufacturing migration</li>
                                    </ul>
                                </div>
                                <div class="highlight-card">
                                    <h5>Growth Drivers</h5>
                                    <ul>
                                        <li>Rapid industrialization in emerging economies</li>
                                        <li>Infrastructure development programs</li>
                                        <li>Automotive production expansion</li>
                                        <li>Technology transfer and skill development</li>
                                    </ul>
                                </div>
                            </div>
                            
                            <div class="country-breakdown">
                                <div class="country-card china">
                                    <h5>China - Market Leader</h5>
                                    <p><strong>Position:</strong> Largest single-country market globally</p>
                                    <p><strong>Characteristics:</strong> Mix of global brands and strong local players</p>
                                    <p><strong>Challenge:</strong> Increasing local competition, government preference for domestic suppliers</p>
                                    <p><strong>Opportunity:</strong> High-end manufacturing upgrade, quality over quantity shift</p>
                                </div>
                                
                                <div class="country-card india">
                                    <h5>India - High Growth Potential</h5>
                                    <p><strong>Market Size:</strong> ~$200M+ annually and growing</p>
                                    <p><strong>Drivers:</strong> Make in India initiative, defense manufacturing</p>
                                    <p><strong>Strategy:</strong> Global players establishing local production</p>
                                    <p><strong>Opportunity:</strong> Early mover advantage in emerging manufacturing hubs</p>
                                </div>
                                
                                <div class="country-card japan-korea">
                                    <h5>Japan & South Korea - Mature Markets</h5>
                                    <p><strong>Characteristics:</strong> High-tech focus, premium tool demand</p>
                                    <p><strong>Local Players:</strong> Strong domestic competition (Mitsubishi, Sumitomo, Korloy)</p>
                                    <p><strong>Opportunities:</strong> Advanced materials, precision applications</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="region-section north-america">
                        <h4><i class="fas fa-globe-americas"></i> North America: Established Market</h4>
                        <div class="region-content">
                            <div class="region-highlights">
                                <div class="highlight-card">
                                    <h5>Market Characteristics</h5>
                                    <ul>
                                        <li>USA dominates with ~$2.5-3B cutting tool market</li>
                                        <li>Strong aerospace and automotive sectors</li>
                                        <li>Distribution-heavy sales model</li>
                                        <li>Premium tool acceptance</li>
                                    </ul>
                                </div>
                                <div class="highlight-card">
                                    <h5>Strategic Trends</h5>
                                    <ul>
                                        <li>Reshoring/nearshoring manufacturing</li>
                                        <li>Defense and aerospace expansion</li>
                                        <li>Infrastructure investment programs</li>
                                        <li>Trade protection measures</li>
                                    </ul>
                                </div>
                            </div>
                            
                            <div class="na-opportunities">
                                <h5>Key Opportunities</h5>
                                <div class="opportunity-grid">
                                    <div class="opportunity">
                                        <strong>Reshoring Benefits</strong>
                                        <p>Manufacturing returning from Asia creating new tool demand</p>
                                    </div>
                                    <div class="opportunity">
                                        <strong>Defense Spending</strong>
                                        <p>Increased military expenditure driving precision machining needs</p>
                                    </div>
                                    <div class="opportunity">
                                        <strong>Mexico Growth</strong>
                                        <p>USMCA benefits creating manufacturing hub opportunities</p>
                                    </div>
                                    <div class="opportunity">
                                        <strong>Infrastructure</strong>
                                        <p>Government investment in infrastructure supporting industrial growth</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="region-section europe">
                        <h4><i class="fas fa-globe-europe"></i> Europe: Premium Focus</h4>
                        <div class="region-content">
                            <div class="region-highlights">
                                <div class="highlight-card">
                                    <h5>Market Dynamics</h5>
                                    <ul>
                                        <li>Germany leads with automotive and machinery</li>
                                        <li>Strong preference for quality tools</li>
                                        <li>Regional supplier advantages</li>
                                        <li>Sustainability focus increasing</li>
                                    </ul>
                                </div>
                                <div class="highlight-card">
                                    <h5>Regulatory Environment</h5>
                                    <ul>
                                        <li>REACH regulations affecting materials</li>
                                        <li>Conflict minerals compliance required</li>
                                        <li>Carbon border adjustments coming</li>
                                        <li>Circular economy initiatives</li>
                                    </ul>
                                </div>
                            </div>
                            
                            <div class="europe-challenges">
                                <h5>Challenges & Adaptations</h5>
                                <div class="challenge-grid">
                                    <div class="challenge">
                                        <strong>Energy Costs</strong>
                                        <p>High energy prices affecting manufacturing economics</p>
                                    </div>
                                    <div class="challenge">
                                        <strong>EV Transition</strong>
                                        <p>Automotive shift impacting traditional tooling demand</p>
                                    </div>
                                    <div class="challenge">
                                        <strong>Supply Chain</strong>
                                        <p>Raw material security concerns driving localization</p>
                                    </div>
                                    <div class="challenge">
                                        <strong>Sustainability</strong>
                                        <p>Increasing customer requirements for green practices</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    loadTechnologyTrends() {
        const content = document.getElementById('technology');
        if (content.querySelector('.loading-placeholder')) {
            content.innerHTML = `
                <h3>Technology Trends & Future Outlook</h3>
                
                <div class="technology-timeline">
                    <h4>Innovation Roadmap 2025-2030</h4>
                    <div class="timeline">
                        <div class="timeline-item current">
                            <div class="timeline-date">2025</div>
                            <div class="timeline-content">
                                <h5>Current State</h5>
                                <p>Advanced coatings, smart tooling pilots, Industry 4.0 adoption</p>
                            </div>
                        </div>
                        <div class="timeline-item near-term">
                            <div class="timeline-date">2026-2027</div>
                            <div class="timeline-content">
                                <h5>Near-term Developments</h5>
                                <p>Widespread IoT integration, AI-powered tool selection, sustainability focus</p>
                            </div>
                        </div>
                        <div class="timeline-item future">
                            <div class="timeline-date">2030</div>
                            <div class="timeline-content">
                                <h5>Future Vision</h5>
                                <p>20% smart tooling market, new superhard materials, circular economy</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="technology-categories">
                    <div class="tech-category materials">
                        <h4><i class="fas fa-atom"></i> Advanced Materials & Coatings</h4>
                        <div class="tech-innovations">
                            <div class="innovation-card">
                                <h5>Multi-layer Nano Coatings</h5>
                                <p>Alternating TiAlN/AlTiN layers providing 20% longer tool life</p>
                                <div class="innovation-status current">Current</div>
                            </div>
                            <div class="innovation-card">
                                <h5>Gradient Substrates</h5>
                                <p>Hard surface with tough core optimizing wear resistance and strength</p>
                                <div class="innovation-status developing">Developing</div>
                            </div>
                            <div class="innovation-card">
                                <h5>Cobalt-free Grades</h5>
                                <p>Alternative binders addressing supply chain and health concerns</p>
                                <div class="innovation-status research">Research</div>
                            </div>
                            <div class="innovation-card">
                                <h5>Diamond Coatings</h5>
                                <p>CVD diamond layers for extreme wear resistance</p>
                                <div class="innovation-status emerging">Emerging</div>
                            </div>
                        </div>
                    </div>

                    <div class="tech-category digital">
                        <h4><i class="fas fa-microchip"></i> Digital Integration & IoT</h4>
                        <div class="tech-innovations">
                            <div class="innovation-card">
                                <h5>Smart Toolholders</h5>
                                <p>Embedded sensors tracking temperature, vibration, and wear</p>
                                <div class="innovation-status current">Current</div>
                            </div>
                            <div class="innovation-card">
                                <h5>AI Tool Selection</h5>
                                <p>Machine learning algorithms optimizing tool choice and parameters</p>
                                <div class="innovation-status developing">Developing</div>
                            </div>
                            <div class="innovation-card">
                                <h5>Predictive Maintenance</h5>
                                <p>Real-time monitoring preventing unexpected tool failures</p>
                                <div class="innovation-status current">Current</div>
                            </div>
                            <div class="innovation-card">
                                <h5>Digital Twins</h5>
                                <p>Virtual models optimizing machining processes and tool life</p>
                                <div class="innovation-status research">Research</div>
                            </div>
                        </div>
                    </div>

                    <div class="tech-category manufacturing">
                        <h4><i class="fas fa-industry"></i> Manufacturing Innovation</h4>
                        <div class="tech-innovations">
                            <div class="innovation-card">
                                <h5>Additive Tool Bodies</h5>
                                <p>3D printed toolholders with optimized cooling channels</p>
                                <div class="innovation-status developing">Developing</div>
                            </div>
                            <div class="innovation-card">
                                <h5>High-Feed Geometries</h5>
                                <p>Specialized designs enabling faster metal removal rates</p>
                                <div class="innovation-status current">Current</div>
                            </div>
                            <div class="innovation-card">
                                <h5>Micro-Machining Tools</h5>
                                <p>Ultra-precise inserts for medical and electronics applications</p>
                                <div class="innovation-status developing">Developing</div>
                            </div>
                            <div class="innovation-card">
                                <h5>Hybrid Manufacturing</h5>
                                <p>Combined additive/subtractive process tooling</p>
                                <div class="innovation-status research">Research</div>
                            </div>
                        </div>
                    </div>

                    <div class="tech-category sustainability">
                        <h4><i class="fas fa-leaf"></i> Sustainability & Circular Economy</h4>
                        <div class="tech-innovations">
                            <div class="innovation-card">
                                <h5>Carbide Recycling</h5>
                                <p>Closed-loop systems recovering tungsten and cobalt</p>
                                <div class="innovation-status current">Current</div>
                            </div>
                            <div class="innovation-card">
                                <h5>Dry Machining Tools</h5>
                                <p>Coatings enabling machining without coolants</p>
                                <div class="innovation-status developing">Developing</div>
                            </div>
                            <div class="innovation-card">
                                <h5>Bio-based Lubricants</h5>
                                <p>Environmentally friendly cutting fluid alternatives</p>
                                <div class="innovation-status emerging">Emerging</div>
                            </div>
                            <div class="innovation-card">
                                <h5>Carbon Neutral Production</h5>
                                <p>Manufacturing processes with net-zero emissions</p>
                                <div class="innovation-status research">Research</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="future-scenarios">
                    <h4><i class="fas fa-crystal-ball"></i> Future Market Scenarios</h4>
                    <div class="scenarios-grid">
                        <div class="scenario optimistic">
                            <h5>Optimistic Scenario</h5>
                            <div class="scenario-metrics">
                                <div class="metric">Market Size: $12B+ by 2030</div>
                                <div class="metric">Growth Rate: 7-8% CAGR</div>
                                <div class="metric">Smart Tooling: 30% adoption</div>
                            </div>
                            <div class="scenario-drivers">
                                <p><strong>Key Drivers:</strong></p>
                                <ul>
                                    <li>Aggressive Industry 4.0 adoption</li>
                                    <li>Strong aerospace and defense growth</li>
                                    <li>Successful EV transition adaptation</li>
                                    <li>Emerging markets rapid industrialization</li>
                                </ul>
                            </div>
                        </div>

                        <div class="scenario base-case">
                            <h5>Base Case Scenario</h5>
                            <div class="scenario-metrics">
                                <div class="metric">Market Size: $9.4B by 2030</div>
                                <div class="metric">Growth Rate: 5.6% CAGR</div>
                                <div class="metric">Smart Tooling: 20% adoption</div>
                            </div>
                            <div class="scenario-drivers">
                                <p><strong>Key Assumptions:</strong></p>
                                <ul>
                                    <li>Steady manufacturing growth</li>
                                    <li>Moderate technology adoption</li>
                                    <li>Balanced automotive transition</li>
                                    <li>Stable geopolitical environment</li>
                                </ul>
                            </div>
                        </div>

                        <div class="scenario pessimistic">
                            <h5>Pessimistic Scenario</h5>
                            <div class="scenario-metrics">
                                <div class="metric">Market Size: $7.5B by 2030</div>
                                <div class="metric">Growth Rate: 2-3% CAGR</div>
                                <div class="metric">Smart Tooling: 10% adoption</div>
                            </div>
                            <div class="scenario-drivers">
                                <p><strong>Risk Factors:</strong></p>
                                <ul>
                                    <li>Global economic recession</li>
                                    <li>Rapid EV transition disruption</li>
                                    <li>Supply chain crises</li>
                                    <li>Additive manufacturing substitution</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupMobileNavigation() {
        // Add mobile menu toggle if needed
        // Header will now stay fixed at the top always
        const header = document.querySelector('.header');
        if (header) {
            header.style.transform = 'translateY(0)';
        }
    }

    setupFormHandling() {
        const contactForm = document.querySelector('.contact-form form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                // Handle form submission
                this.showNotification('Thank you for your inquiry. We will contact you shortly.', 'success');
            });
        }
    }

    setupDownloadTracking() {
        document.querySelectorAll('.download-btn[href]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filename = e.target.closest('a').getAttribute('href');
                console.log(`Download tracked: ${filename}`);
                // Add analytics tracking here
            });
        });
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        });
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MarketAnalysisApp();
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.intelligence-card, .stat-card, .resource-item').forEach(el => {
        observer.observe(el);
    });
});