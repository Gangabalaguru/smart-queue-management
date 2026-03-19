// services/tokenService.js
import { RationShopToken, HospitalToken, GovernmentToken } from "../models/tokenModels.js";

const getModelByServiceType = (serviceType) => {
  if (serviceType === "ration-shop") return RationShopToken;
  if (serviceType === "hospital") return HospitalToken;
  if (serviceType === "government") return GovernmentToken;
  throw new Error("Invalid service type");
};

// Generate token
export const generateToken = async ({ serviceType, location, userName, userEmail, purpose }) => {
  const Model = getModelByServiceType(serviceType);

  // Count tokens already generated for this location
  const tokenCount = await Model.countDocuments({ location });
  const tokenNumber = tokenCount + 1;

  const token = new Model({ tokenNumber, serviceType, location, userName, userEmail, purpose });
  await token.save();

  return token;
};

// Fetch tokens by serviceType + location
export const getTokensByLocation = async (serviceType, location) => {
  const Model = getModelByServiceType(serviceType);
  return Model.find({ location }).sort({ createdAt: 1 });
};