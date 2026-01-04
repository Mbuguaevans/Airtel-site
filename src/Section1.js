import { useState } from 'react';
import './Section1.css';

function Section1() {
    const [activeTab, setActiveTab] = useState('hbb');  // Default to HBB since that's what's shown

    return (
        <div className="container1">
            {/* LEFT SIDE - H1 */}
            <h1>Recharge & Pay bills</h1>

            {/* RIGHT SIDE - Tabs + Form */}
            <div className="right-content">
                {/* Tab buttons with icons */}
                <div className="inside1">
                    <button
                        className={`tab-btn ${activeTab === 'prepaid' ? 'active' : ''}`}
                        onClick={() => setActiveTab('prepaid')}
                    >
                        📱 Prepaid
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'postpaid' ? 'active' : ''}`}
                        onClick={() => setActiveTab('postpaid')}
                    >
                        📄 Postpaid
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'hbb' ? 'active' : ''}`}
                        onClick={() => setActiveTab('hbb')}
                    >
                        📺 HBB
                    </button>
                </div>

                {/* Form content - Prepaid */}
                {activeTab === 'prepaid' && (
                    <div className="form-row">
                        <div className="input-group">
                            <span className="prefix">+254</span>
                            <input type="text" placeholder="Enter phone number" />
                        </div>
                        <button className="action-btn">BUY AIRTIME/DATA</button>
                    </div>
                )}

                {/* Form content - Postpaid */}
                {activeTab === 'postpaid' && (
                    <div className="form-row">
                        <div className="input-group">
                            <span className="prefix">+254</span>
                            <input type="text" placeholder="Enter account number" />
                        </div>
                        <button className="action-btn">PAY BILL/BUY BUNDLE</button>
                    </div>
                )}

                {/* Form content - HBB */}
                {activeTab === 'hbb' && (
                    <div className="form-row">
                        <div className="input-group">
                            <span className="prefix">+254</span>
                            <input type="text" placeholder="Enter hbb number" />
                        </div>
                        <button className="action-btn">BUY BUNDLE</button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Section1;