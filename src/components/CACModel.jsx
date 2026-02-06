import { useState, useMemo } from 'react'
import InputField from './InputField'
import MetricCard from './MetricCard'
import Toggle from './Toggle'
import FunnelVisualization from './FunnelVisualization'

const CACModel = () => {
  // Channel toggles
  const [outboundEnabled, setOutboundEnabled] = useState(true)
  const [inboundEnabled, setInboundEnabled] = useState(true)

  // Outbound inputs
  const [outboundInputs, setOutboundInputs] = useState({
    sdrSalary: 3000,
    numberOfSdrs: 40,
    subscriptionCosts: 500,
    contactsPerMonth: 2000,
    contactToLeadRate: 2,
    leadToCustomerRate: 8,
    timeToMarket: 11,
  })

  // Inbound/Paid inputs
  const [inboundInputs, setInboundInputs] = useState({
    mediaSpend: 50000,
    cpm: 55,
    ctr: 0.59,
    leadConversionRate: 5,
    leadToCustomerRate: 8,
    timeToMarket: 1,
  })

  // Outbound calculations
  const outboundMetrics = useMemo(() => {
    const { sdrSalary, numberOfSdrs, subscriptionCosts, contactsPerMonth, contactToLeadRate, leadToCustomerRate } = outboundInputs
    
    // Total monthly cost
    const totalMonthlyCost = (sdrSalary * numberOfSdrs) + subscriptionCosts
    
    // Total contacts per month (all SDRs)
    const totalContacts = contactsPerMonth * numberOfSdrs
    
    // Leads generated (contacts * conversion rate)
    const leads = totalContacts * (contactToLeadRate / 100)
    
    // Customers acquired (leads * conversion rate)
    const customers = leads * (leadToCustomerRate / 100)
    
    // CAC = Total Cost / Customers
    const cac = customers > 0 ? totalMonthlyCost / customers : 0
    
    return {
      totalMonthlyCost,
      totalContacts,
      leads,
      customers,
      cac,
      costPerContact: totalContacts > 0 ? totalMonthlyCost / totalContacts : 0,
      costPerLead: leads > 0 ? totalMonthlyCost / leads : 0,
    }
  }, [outboundInputs])

  // Inbound/Paid calculations
  const inboundMetrics = useMemo(() => {
    const { mediaSpend, cpm, ctr, leadConversionRate, leadToCustomerRate } = inboundInputs
    
    // Impressions = (Media Spend / CPM) * 1000
    const impressions = (mediaSpend / cpm) * 1000
    
    // Clicks = Impressions * CTR
    const clicks = impressions * (ctr / 100)
    
    // CPC (Cost Per Click) - each click carries cost of all impressions that didn't click
    const cpc = clicks > 0 ? mediaSpend / clicks : 0
    
    // Leads = Clicks * Lead Conversion Rate
    const leads = clicks * (leadConversionRate / 100)
    
    // CPL (Cost Per Lead) - each lead carries cost of all clicks that didn't convert
    const cpl = leads > 0 ? mediaSpend / leads : 0
    
    // Customers = Leads * Lead to Customer Rate
    const customers = leads * (leadToCustomerRate / 100)
    
    // CAC = Media Spend / Customers
    const cac = customers > 0 ? mediaSpend / customers : 0
    
    return {
      impressions,
      clicks,
      leads,
      customers,
      cpc,
      cpl,
      cac,
    }
  }, [inboundInputs])

  // Blended CAC calculation
  const blendedMetrics = useMemo(() => {
    let totalSpend = 0
    let totalCustomers = 0
    
    if (outboundEnabled) {
      totalSpend += outboundMetrics.totalMonthlyCost
      totalCustomers += outboundMetrics.customers
    }
    
    if (inboundEnabled) {
      totalSpend += inboundInputs.mediaSpend
      totalCustomers += inboundMetrics.customers
    }
    
    const blendedCac = totalCustomers > 0 ? totalSpend / totalCustomers : 0
    
    return {
      totalSpend,
      totalCustomers,
      blendedCac,
    }
  }, [outboundEnabled, inboundEnabled, outboundMetrics, inboundMetrics, inboundInputs.mediaSpend])

  const updateOutboundInput = (key, value) => {
    setOutboundInputs(prev => ({ ...prev, [key]: value }))
  }

  const updateInboundInput = (key, value) => {
    setInboundInputs(prev => ({ ...prev, [key]: value }))
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">
          CAC Modelling
        </h1>
        <p className="mt-2 text-gray-500">
          Model customer acquisition costs across outbound and paid channels
        </p>
      </div>

      {/* Blended CAC Summary */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium text-gray-900">Blended Overview</h2>
          <div className="flex items-center gap-4">
            <Toggle
              label="Outbound"
              enabled={outboundEnabled}
              onChange={setOutboundEnabled}
            />
            <Toggle
              label="Inbound"
              enabled={inboundEnabled}
              onChange={setInboundEnabled}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MetricCard
            label="Total Monthly Spend"
            value={formatCurrency(blendedMetrics.totalSpend)}
            sublabel="Across all channels"
          />
          <MetricCard
            label="Total Customers"
            value={formatNumber(blendedMetrics.totalCustomers)}
            sublabel="Monthly acquisition"
            highlight
          />
          <MetricCard
            label="Blended CAC"
            value={formatCurrency(blendedMetrics.blendedCac)}
            sublabel="Cost per customer"
            primary
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Outbound Section */}
        <div className={`bg-white rounded-2xl shadow-sm border border-gray-200 p-6 transition-opacity duration-300 ${!outboundEnabled ? 'opacity-50' : ''}`}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-gray-900"></div>
              <h2 className="text-lg font-medium text-gray-900">Outbound</h2>
            </div>
            <span className="text-sm text-gray-500">Direct Prospecting</span>
          </div>

          {/* Outbound Inputs */}
          <div className="space-y-4 mb-6">
            <div className="grid grid-cols-3 gap-4">
              <InputField
                label="Outbound Salary"
                value={outboundInputs.sdrSalary}
                onChange={(v) => updateOutboundInput('sdrSalary', v)}
                prefix="$"
                disabled={!outboundEnabled}
              />
              <InputField
                label="Contacts per Month"
                value={outboundInputs.contactsPerMonth}
                onChange={(v) => updateOutboundInput('contactsPerMonth', v)}
                icon="person"
                disabled={!outboundEnabled}
              />
              <InputField
                label="Number of SDRs"
                value={outboundInputs.numberOfSdrs}
                onChange={(v) => updateOutboundInput('numberOfSdrs', v)}
                disabled={!outboundEnabled}
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <InputField
                label="Contact to Lead Rate"
                value={outboundInputs.contactToLeadRate}
                onChange={(v) => updateOutboundInput('contactToLeadRate', v)}
                suffix="%"
                disabled={!outboundEnabled}
              />
              <InputField
                label="Time to Market"
                value={outboundInputs.timeToMarket}
                onChange={(v) => updateOutboundInput('timeToMarket', v)}
                prefix="Days"
                disabled={!outboundEnabled}
              />
              <InputField
                label="Lead to Customer Rate"
                value={outboundInputs.leadToCustomerRate}
                onChange={(v) => updateOutboundInput('leadToCustomerRate', v)}
                suffix="%"
                disabled={!outboundEnabled}
              />
            </div>
          </div>

          {/* Outbound Funnel */}
          <FunnelVisualization
            stages={[
              { label: 'Contacts', value: formatNumber(outboundMetrics.totalContacts), cost: formatCurrency(outboundMetrics.costPerContact) },
              { label: 'Leads', value: formatNumber(outboundMetrics.leads), cost: formatCurrency(outboundMetrics.costPerLead) },
              { label: 'Customers', value: formatNumber(outboundMetrics.customers), cost: formatCurrency(outboundMetrics.cac) },
            ]}
            disabled={!outboundEnabled}
          />

          {/* Outbound CAC */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Outbound CAC</span>
              <span className="text-2xl font-semibold text-gray-900">
                {formatCurrency(outboundMetrics.cac)}
              </span>
            </div>
          </div>
        </div>

        {/* Inbound/Paid Section */}
        <div className={`bg-white rounded-2xl shadow-sm border border-gray-200 p-6 transition-opacity duration-300 ${!inboundEnabled ? 'opacity-50' : ''}`}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-gray-400"></div>
              <h2 className="text-lg font-medium text-gray-900">Inbound</h2>
            </div>
            <span className="text-sm text-gray-500">Paid Traffic</span>
          </div>

          {/* Inbound Inputs */}
          <div className="space-y-4 mb-6">
            <div className="grid grid-cols-3 gap-4">
              <InputField
                label="Media Spend"
                value={inboundInputs.mediaSpend}
                onChange={(v) => updateInboundInput('mediaSpend', v)}
                prefix="$"
                disabled={!inboundEnabled}
              />
              <InputField
                label="CPM"
                value={inboundInputs.cpm}
                onChange={(v) => updateInboundInput('cpm', v)}
                prefix="$"
                disabled={!inboundEnabled}
              />
              <InputField
                label="CTR"
                value={inboundInputs.ctr}
                onChange={(v) => updateInboundInput('ctr', v)}
                suffix="%"
                step={0.01}
                disabled={!inboundEnabled}
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <InputField
                label="Funnel Conversion Rate"
                value={inboundInputs.leadConversionRate}
                onChange={(v) => updateInboundInput('leadConversionRate', v)}
                suffix="%"
                disabled={!inboundEnabled}
              />
              <InputField
                label="Time to Market"
                value={inboundInputs.timeToMarket}
                onChange={(v) => updateInboundInput('timeToMarket', v)}
                prefix="Days"
                disabled={!inboundEnabled}
              />
              <InputField
                label="Lead to Customer Rate"
                value={inboundInputs.leadToCustomerRate}
                onChange={(v) => updateInboundInput('leadToCustomerRate', v)}
                suffix="%"
                disabled={!inboundEnabled}
              />
            </div>
          </div>

          {/* Inbound Funnel */}
          <FunnelVisualization
            stages={[
              { label: 'Impressions', value: formatNumber(inboundMetrics.impressions), cost: `${formatCurrency(inboundInputs.cpm)}/1k` },
              { label: 'Clicks', value: formatNumber(inboundMetrics.clicks), cost: formatCurrency(inboundMetrics.cpc) },
              { label: 'Leads', value: formatNumber(inboundMetrics.leads), cost: formatCurrency(inboundMetrics.cpl) },
              { label: 'Customers', value: formatNumber(inboundMetrics.customers), cost: formatCurrency(inboundMetrics.cac) },
            ]}
            disabled={!inboundEnabled}
          />

          {/* Inbound CAC */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Inbound CAC</span>
              <span className="text-2xl font-semibold text-gray-900">
                {formatCurrency(inboundMetrics.cac)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Cost Propagation Explanation */}
      <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Cost Propagation</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Outbound Model</h4>
            <p className="text-sm text-gray-500">
              Fixed monthly labor (SDR salaries + tools) produces contact attempts. 
              A percentage become leads, another percentage become paying customers. 
              CAC = Total Monthly Cost ÷ Customers Acquired
            </p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Paid Traffic Model</h4>
            <p className="text-sm text-gray-500">
              Each stage inherits the cost of every stage before it. A click contains 
              the cost of all impressions that didn't click. A customer carries the 
              cost of every failed impression, click, and lead upstream.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CACModel
