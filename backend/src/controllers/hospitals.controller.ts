import type { Request, Response } from "express";
import { getHospitalDetails, getNearbyHospitals } from "../services/hospitals.service";
import type { NearbyQuery } from "../utils/validators";

export async function nearbyHandler(req: Request, res: Response): Promise<void> {
  res.json(await getNearbyHospitals(req.query as unknown as NearbyQuery));
}

export async function detailsHandler(req: Request, res: Response): Promise<void> {
  res.json(await getHospitalDetails(String(req.params["placeId"])));
}
