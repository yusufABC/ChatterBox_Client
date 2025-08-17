import React, { useState } from "react";
import { FaCrown, FaStar, FaGem } from "react-icons/fa";
import UseAuth from "../../Hooks/UseAuth";
import { StripeCheckout } from "./StripeCheckout ";

const membershipPlans = [
  {
    name: "Basic",
    price: 0,
    badge: <FaStar className="text-gray-400" />,
    features: [
      "Post up to 5 times",
      "Standard profile",
      "Access to normal content",
    ],
    buttonText: "Current Plan",
    buttonDisabled: true,
    bgColor: "bg-gray-50",
    borderColor: "border-gray-200",
    accentColor: "text-gray-600",
  },
  {
    name: "Gold",
    price: 5,
    badge: <FaCrown className="text-yellow-500" />,
    features: [
      "Post up to 10 times",
      "Verified Gold Badge",
      "Access to exclusive content",
      "Priority support",
    ],
    buttonText: "Upgrade to Gold",
    buttonDisabled: false,
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    accentColor: "text-yellow-700",
  },
  {
    name: "Platinum",
    price: 10,
    badge: <FaGem className="text-purple-500" />,
    features: [
      "Unlimited posts",
      "Verified Platinum Badge",
      "Early access to features",
      "Priority support & premium perks",
    ],
    buttonText: "Upgrade to Platinum",
    buttonDisabled: false,
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    accentColor: "text-purple-700",
  },
];

const MembershipCards = () => {
  const { user } = UseAuth();
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {membershipPlans.map((plan) => (
          <div
            key={plan.name}
            className={`relative p-8 rounded-2xl shadow-lg ${plan.bgColor} ${plan.borderColor} border transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
          >
            {/* Badge */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-3 shadow-md">
              {plan.badge}
            </div>

            {/* Header */}
            <div className="text-center mt-8">
              <h2 className="text-3xl font-extrabold text-gray-900">{plan.name}</h2>
              <p className={`mt-2 text-lg font-medium ${plan.accentColor}`}>
                {plan.price === 0 ? "Free Forever" : `Only ৳${plan.price * 100}/$${plan.price}`}
              </p>
            </div>

            {/* Features */}
            <div className="mt-6">
              <ul className="space-y-3 text-gray-600 text-sm">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center">
                    <svg
                      className={`w-5 h-5 ${plan.accentColor} mr-2`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Button */}
            <div className="mt-8">
              <button
                disabled={plan.buttonDisabled}
                className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all duration-200 ${
                  plan.buttonDisabled
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
                }`}
                onClick={() => !plan.buttonDisabled && setSelectedPlan(plan)}
              >
                {plan.buttonText}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Payment Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full relative">
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 text-xl font-bold"
            >
              ×
            </button>
            <h2 className="text-2xl font-bold mb-4 text-center">
              {selectedPlan.name} Membership Payment
            </h2>
            <StripeCheckout
              membership={selectedPlan.name}
              price={selectedPlan.price}
              userEmail={user.email}
              onSuccess={() => setSelectedPlan(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MembershipCards;
