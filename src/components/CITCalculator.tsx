"use client";

import React, { useState } from "react";
import { DollarSign, Calculator } from "lucide-react";
import {
  CompanyTaxGuideInputs,
  calculateCompanyIncomeTaxFromGuide,
} from "@/utils/taxCalculations";

const CITCalculator: React.FC = () => {
  const [inputs, setInputs] = useState<CompanyTaxGuideInputs>({
    Profit_Before_Tax: 0,
  });

  const [results, setResults] = useState<any>(null);

  // Format number input handler
  const handleNumberInput = (
    field: keyof CompanyTaxGuideInputs,
    value: string
  ) => {
    const cleaned = value.replace(/[₦N,]/g, "");
    const numValue = cleaned === "" ? 0 : parseFloat(cleaned);
    if (!isNaN(numValue)) {
      setInputs((prev) => ({ ...prev, [field]: numValue }));
    }
  };

  // Format currency for display
  const formatCurrency = (amount: number): string => {
    return amount.toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // Calculate CIT
  const handleCalculate = () => {
    const result = calculateCompanyIncomeTaxFromGuide(inputs, "large");
    setResults(result);
  };

  // Calculate totals
  const totalAddBacks =
    (inputs.Depreciation_PPE || 0) +
    (inputs.Amortisation_Intangible || 0) +
    (inputs.Share_of_Loss_Associate || 0) +
    (inputs.Bad_Debt_Recovered || 0) +
    (inputs.Unrealised_Fair_Value_Loss || 0) +
    (inputs.Liability_Waived_Released_Or_Recovered || 0) +
    (inputs.Expenditure_Not_For_Trade || 0) +
    (inputs.Insurance_Recoveries || 0) +
    (inputs.Penalties_And_Fines || 0) +
    (inputs.Unrealised_Exchange_Difference || 0) +
    (inputs.Expense_Without_VAT || 0);

  const totalExemptItems =
    (inputs.Realised_Fair_Value_Gain || 0) +
    (inputs.Franked_Investment_Income || 0) +
    (inputs.Other_Non_Taxable_Income || 0);

  const adjustedProfit =
    (inputs.Profit_Before_Tax || 0) + totalAddBacks - totalExemptItems;

  const totalCapitalAllowance =
    (inputs.Capital_Allowance_Brought_Forward || 0) +
    (inputs.Current_Year_Capital_Allowance || 0);

  const assessableProfit = Math.max(0, adjustedProfit - totalCapitalAllowance);

  const totalIncomeAfterLossRelief = Math.max(
    0,
    assessableProfit - (inputs.Loss_Relief_Utilized || 0)
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center gap-2 mb-6">
          <Calculator className="h-6 w-6 text-accent-500" />
          <h1 className="text-2xl font-display font-semibold text-primary-700">
            Company Income Tax Calculator
          </h1>
        </div>

        {/* SECTION 1 — Profit Before Tax (PBT) */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-primary-700 mb-4">
            SECTION 1 — Profit Before Tax (PBT)
          </h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Profit Before Tax (PBT)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                value={
                  inputs.Profit_Before_Tax
                    ? formatCurrency(inputs.Profit_Before_Tax)
                    : ""
                }
                onChange={(e) =>
                  handleNumberInput("Profit_Before_Tax", e.target.value)
                }
                placeholder="Enter Profit Before Tax"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-500"
              />
            </div>
          </div>
        </div>

        {/* SECTION 2 — Add Back Disallowed Items */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-primary-700 mb-4">
            SECTION 2 — Add Back Disallowed Items
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            (All optional. Same layout style as VAT fields.)
          </p>
          <div className="space-y-3">
            {[
              {
                key: "Depreciation_PPE" as keyof CompanyTaxGuideInputs,
                label: "Depreciation of PPE",
              },
              {
                key: "Amortisation_Intangible" as keyof CompanyTaxGuideInputs,
                label: "Amortization of Intangible Assets",
              },
              {
                key: "Share_of_Loss_Associate" as keyof CompanyTaxGuideInputs,
                label: "Share of Loss on Investment in Associate",
              },
              {
                key: "Bad_Debt_Recovered" as keyof CompanyTaxGuideInputs,
                label: "Bad Debts Previously Written Off but Now Recovered",
              },
              {
                key: "Unrealised_Fair_Value_Loss" as keyof CompanyTaxGuideInputs,
                label: "Unrealised Fair Value Loss on Financial Assets",
              },
              {
                key: "Liability_Waived_Released_Or_Recovered" as keyof CompanyTaxGuideInputs,
                label: "Liability Waived / Released / Recovered",
              },
              {
                key: "Expenditure_Not_For_Trade" as keyof CompanyTaxGuideInputs,
                label: "Expenses on Assets Not Used for Trade/Business",
              },
              {
                key: "Insurance_Recoveries" as keyof CompanyTaxGuideInputs,
                label: "Any Sum Recoverable Under Insurance",
              },
              {
                key: "Penalties_And_Fines" as keyof CompanyTaxGuideInputs,
                label: "Penalty or Fines",
              },
              {
                key: "Unrealised_Exchange_Difference" as keyof CompanyTaxGuideInputs,
                label: "Unrealised Exchange Differences",
              },
              {
                key: "Expense_Without_VAT" as keyof CompanyTaxGuideInputs,
                label: "Expense Where VAT Was Not Charged",
              },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={
                      inputs[field.key]
                        ? formatCurrency(inputs[field.key] as number)
                        : ""
                    }
                    onChange={(e) => handleNumberInput(field.key, e.target.value)}
                    placeholder="Enter amount or leave blank"
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-500"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Total Disallowed Add-Backs (Auto-calculated)
            </label>
            <input
              type="text"
              value={formatCurrency(totalAddBacks)}
              readOnly
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-700"
            />
          </div>
        </div>

        {/* SECTION 2.5 — Tax-Exempt Items (Deductions) */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-primary-700 mb-4">
            SECTION 2.5 — Deduct Tax-Exempt Items
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            (All optional. Non-taxable income items.)
          </p>
          <div className="space-y-3">
            {[
              {
                key: "Realised_Fair_Value_Gain" as keyof CompanyTaxGuideInputs,
                label: "Realised Fair Value Gain on Financial Assets",
              },
              {
                key: "Franked_Investment_Income" as keyof CompanyTaxGuideInputs,
                label: "Franked Investment Income (FII)",
              },
              {
                key: "Other_Non_Taxable_Income" as keyof CompanyTaxGuideInputs,
                label: "Other Non-Taxable Income",
              },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={
                      inputs[field.key]
                        ? formatCurrency(inputs[field.key] as number)
                        : ""
                    }
                    onChange={(e) => handleNumberInput(field.key, e.target.value)}
                    placeholder="Enter amount or leave blank"
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-500"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Total Tax-Exempt Items (Auto-calculated)
            </label>
            <input
              type="text"
              value={formatCurrency(totalExemptItems)}
              readOnly
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-700"
            />
          </div>
        </div>

        {/* SECTION 3 — Adjusted Profit */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-primary-700 mb-4">
            SECTION 3 — Adjusted Profit
          </h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Adjusted Profit (PBT + Disallowed Items - Tax-Exempt Items)
            </label>
            <input
              type="text"
              value={formatCurrency(adjustedProfit)}
              readOnly
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-700"
            />
          </div>
        </div>

        {/* SECTION 4 — Capital Allowance */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-primary-700 mb-4">
            SECTION 4 — Capital Allowance
          </h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Capital Allowance Brought Forward
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <DollarSign className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={
                    inputs.Capital_Allowance_Brought_Forward
                      ? formatCurrency(inputs.Capital_Allowance_Brought_Forward)
                      : ""
                  }
                  onChange={(e) =>
                    handleNumberInput(
                      "Capital_Allowance_Brought_Forward",
                      e.target.value
                    )
                  }
                  placeholder="Enter amount or leave blank"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Current Year Capital Allowance
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <DollarSign className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={
                    inputs.Current_Year_Capital_Allowance
                      ? formatCurrency(inputs.Current_Year_Capital_Allowance)
                      : ""
                  }
                  onChange={(e) =>
                    handleNumberInput(
                      "Current_Year_Capital_Allowance",
                      e.target.value
                    )
                  }
                  placeholder="Enter amount or leave blank"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Capital Allowance (Auto-calculated)
              </label>
              <input
                type="text"
                value={formatCurrency(totalCapitalAllowance)}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-700"
              />
            </div>
          </div>
        </div>

        {/* SECTION 5 — Assessable Profit */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-primary-700 mb-4">
            SECTION 5 — Assessable Profit
          </h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Assessable Profit (Adjusted Profit – Capital Allowance)
            </label>
            <input
              type="text"
              value={formatCurrency(assessableProfit)}
              readOnly
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-700"
            />
          </div>
        </div>

        {/* SECTION 6 — Loss Relief (Optional) */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-primary-700 mb-4">
            SECTION 6 — Loss Relief (Optional)
          </h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Loss Relief Utilized
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <DollarSign className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={
                    inputs.Loss_Relief_Utilized
                      ? formatCurrency(inputs.Loss_Relief_Utilized)
                      : ""
                  }
                  onChange={(e) =>
                    handleNumberInput("Loss_Relief_Utilized", e.target.value)
                  }
                  placeholder="Enter amount or leave blank"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Income After Loss Relief (Auto-calculated)
              </label>
              <input
                type="text"
                value={formatCurrency(totalIncomeAfterLossRelief)}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-700"
              />
            </div>
          </div>
        </div>

        {/* SECTION 7 — CIT Computation */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-primary-700 mb-4">
            SECTION 7 — CIT Computation
          </h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Taxable Profit (Auto-calculated)
              </label>
              <input
                type="text"
                value={formatCurrency(totalIncomeAfterLossRelief)}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-700"
              />
            </div>
            {results && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company Income Tax @ 30% / SME rate (Auto-calculated)
                  </label>
                  <input
                    type="text"
                    value={formatCurrency(results.breakdown.CIT_30_Percent)}
                    readOnly
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Minimum Tax (If Applicable) (Auto-calculated)
                  </label>
                  <input
                    type="text"
                    value={formatCurrency(results.breakdown.Minimum_Tax)}
                    readOnly
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Final CIT Payable (Auto-calculated)
                  </label>
                  <input
                    type="text"
                    value={formatCurrency(results.breakdown.Final_CIT_Payable)}
                    readOnly
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-700 font-semibold"
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Calculate Button */}
        <div className="mt-6">
          <button
            onClick={handleCalculate}
            className="w-full bg-accent-500 text-white py-3 px-4 rounded-md hover:bg-accent-600 transition-colors flex items-center justify-center space-x-2 font-semibold"
          >
            <Calculator className="h-5 w-5" />
            <span>Calculate CIT</span>
          </button>
        </div>

        {/* Results Summary */}
        {results && (
          <div className="mt-6 p-4 bg-gray-50 rounded-md border border-gray-200">
            <h3 className="text-lg font-semibold text-primary-700 mb-3">
              Calculation Summary
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Development Levy (4%):</span>
                <span className="ml-2 font-semibold text-gray-900">
                  ₦{formatCurrency(results.breakdown.Development_Levy_4_Percent)}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Total Tax Payable:</span>
                <span className="ml-2 font-semibold text-primary-700">
                  ₦{formatCurrency(results.breakdown.Total_Tax_Payable)}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Effective Tax Rate:</span>
                <span className="ml-2 font-semibold text-gray-900">
                  {results.breakdown.Effective_Tax_Rate.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CITCalculator;

