export interface KenyaDisease {
  id: number;
  code: string;
  slug: string;
  name: string;
  category: string;
  burden_or_status: string;
  transmission_or_etiology: string;
  common_symptoms: string[];
  management_and_prevention: string[];
  country: "Kenya";
}

export const kenya_disease: KenyaDisease[] = [
  {
    "id": 1,
    "code": "KE-DIS-001",
    "slug": "malaria",
    "name": "Malaria",
    "category": "Infectious & Parasitic",
    "burden_or_status": "High",
    "transmission_or_etiology": "Vector-borne (Anopheles mosquito)",
    "common_symptoms": [
      "Fever",
      "Chills",
      "Headache",
      "Sweats",
      "Myalgia"
    ],
    "management_and_prevention": [
      "Artemisinin-based combination therapy (ACT)",
      "Insecticide-treated nets",
      "Indoor residual spraying"
    ],
    "country": "Kenya"
  },
  {
    "id": 2,
    "code": "KE-DIS-002",
    "slug": "tuberculosis_pulmonary",
    "name": "Tuberculosis (Pulmonary)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "High",
    "transmission_or_etiology": "Airborne (Mycobacterium tuberculosis)",
    "common_symptoms": [
      "Chronic cough (>2-3 weeks)",
      "Fever",
      "Night sweats",
      "Weight loss"
    ],
    "management_and_prevention": [
      "RIPE regimen (6 months)",
      "DOTS adherence",
      "Sputum/GeneXpert screening"
    ],
    "country": "Kenya"
  },
  {
    "id": 3,
    "code": "KE-DIS-003",
    "slug": "hiv_aids",
    "name": "HIV / AIDS",
    "category": "Infectious & Parasitic",
    "burden_or_status": "High",
    "transmission_or_etiology": "Body fluids / Vertical / Sexual",
    "common_symptoms": [
      "Recurrent infections",
      "Weight loss",
      "Chronic diarrhea",
      "Lymphadenopathy"
    ],
    "management_and_prevention": [
      "Antiretroviral therapy (ART)",
      "PrEP / PEP",
      "Regular viral load monitoring"
    ],
    "country": "Kenya"
  },
  {
    "id": 4,
    "code": "KE-DIS-004",
    "slug": "cholera",
    "name": "Cholera",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Epidemic Prone",
    "transmission_or_etiology": "Fecal-oral / Contaminated water",
    "common_symptoms": [
      "Profuse watery diarrhea",
      "Vomiting",
      "Severe dehydration",
      "Leg cramps"
    ],
    "management_and_prevention": [
      "Oral rehydration salts (ORS)",
      "IV fluids",
      "Antibiotics in severe cases",
      "Safe water & sanitation"
    ],
    "country": "Kenya"
  },
  {
    "id": 5,
    "code": "KE-DIS-005",
    "slug": "typhoid_fever",
    "name": "Typhoid Fever",
    "category": "Infectious & Parasitic",
    "burden_or_status": "High",
    "transmission_or_etiology": "Fecal-oral (Salmonella Typhi)",
    "common_symptoms": [
      "Sustained high fever",
      "Headache",
      "Abdominal pain",
      "Constipation or diarrhea"
    ],
    "management_and_prevention": [
      "Antibiotic therapy",
      "Safe drinking water",
      "Hand hygiene & sanitation"
    ],
    "country": "Kenya"
  },
  {
    "id": 6,
    "code": "KE-DIS-006",
    "slug": "bacillary_dysentery_shigellosis",
    "name": "Bacillary Dysentery (Shigellosis)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Moderate-High",
    "transmission_or_etiology": "Fecal-oral (Shigella spp.)",
    "common_symptoms": [
      "Bloody diarrhea",
      "Fever",
      "Abdominal cramps",
      "Tenesmus"
    ],
    "management_and_prevention": [
      "Fluid replacement",
      "Targeted antibiotics",
      "Hand hygiene"
    ],
    "country": "Kenya"
  },
  {
    "id": 7,
    "code": "KE-DIS-007",
    "slug": "amoebiasis",
    "name": "Amoebiasis",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Moderate-High",
    "transmission_or_etiology": "Fecal-oral (Entamoeba histolytica)",
    "common_symptoms": [
      "Diarrhea or dysentery",
      "Abdominal pain",
      "Flatulence",
      "Liver tenderness (abscess)"
    ],
    "management_and_prevention": [
      "Metronidazole followed by luminal agent",
      "Clean water & food hygiene"
    ],
    "country": "Kenya"
  },
  {
    "id": 8,
    "code": "KE-DIS-008",
    "slug": "measles",
    "name": "Measles",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Epidemic Prone",
    "transmission_or_etiology": "Respiratory droplets / Airborne",
    "common_symptoms": [
      "High fever",
      "Maculopapular rash",
      "Cough",
      "Coryza",
      "Conjunctivitis"
    ],
    "management_and_prevention": [
      "MMR / Measles vaccination",
      "Vitamin A supplementation",
      "Supportive care"
    ],
    "country": "Kenya"
  },
  {
    "id": 9,
    "code": "KE-DIS-009",
    "slug": "meningococcal_meningitis",
    "name": "Meningococcal Meningitis",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Epidemic Prone",
    "transmission_or_etiology": "Respiratory droplets",
    "common_symptoms": [
      "Sudden fever",
      "Stiff neck",
      "Severe headache",
      "Photophobia",
      "Altered consciousness"
    ],
    "management_and_prevention": [
      "Prompt IV ceftriaxone/penicillin",
      "Vaccination",
      "Chemoprophylaxis for close contacts"
    ],
    "country": "Kenya"
  },
  {
    "id": 10,
    "code": "KE-DIS-010",
    "slug": "visceral_leishmaniasis_kala_azar",
    "name": "Visceral Leishmaniasis (Kala-azar)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Regional / Endemic",
    "transmission_or_etiology": "Sandfly bite (Phlebotomus spp.)",
    "common_symptoms": [
      "Prolonged fever",
      "Splenomegaly",
      "Hepatomegaly",
      "Weight loss",
      "Anemia"
    ],
    "management_and_prevention": [
      "Antileishmanial therapy (Amphotericin B / Sodium stibogluconate)",
      "Vector control"
    ],
    "country": "Kenya"
  },
  {
    "id": 11,
    "code": "KE-DIS-011",
    "slug": "cutaneous_leishmaniasis",
    "name": "Cutaneous Leishmaniasis",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Regional / Endemic",
    "transmission_or_etiology": "Sandfly bite",
    "common_symptoms": [
      "Chronic skin ulcers",
      "Raised nodules",
      "Scarring"
    ],
    "management_and_prevention": [
      "Local or systemic antileishmanial treatment",
      "Wound care & vector protection"
    ],
    "country": "Kenya"
  },
  {
    "id": 12,
    "code": "KE-DIS-012",
    "slug": "schistosomiasis_bilharzia",
    "name": "Schistosomiasis (Bilharzia)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Regional / Endemic",
    "transmission_or_etiology": "Freshwater snail-borne larvae",
    "common_symptoms": [
      "Hematuria (urinary)",
      "Abdominal pain / diarrhea (intestinal)",
      "Fatigue"
    ],
    "management_and_prevention": [
      "Praziquantel mass drug administration",
      "Avoiding contaminated freshwater contact"
    ],
    "country": "Kenya"
  },
  {
    "id": 13,
    "code": "KE-DIS-013",
    "slug": "soil_transmitted_helminthiasis_ascariasis_hookworm_trichuriasis",
    "name": "Soil-Transmitted Helminthiasis (Ascariasis/Hookworm/Trichuriasis)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "High",
    "transmission_or_etiology": "Soil / Fecal-oral contact",
    "common_symptoms": [
      "Abdominal discomfort",
      "Anemia (hookworm)",
      "Growth faltering in children"
    ],
    "management_and_prevention": [
      "Albendazole or mebendazole deworming",
      "Sanitation & footwear"
    ],
    "country": "Kenya"
  },
  {
    "id": 14,
    "code": "KE-DIS-014",
    "slug": "lymphatic_filariasis_elephantiasis",
    "name": "Lymphatic Filariasis (Elephantiasis)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Regional / Endemic",
    "transmission_or_etiology": "Mosquito bite",
    "common_symptoms": [
      "Lymphedema",
      "Hydrocele",
      "Recurrent acute adenolymphangitis"
    ],
    "management_and_prevention": [
      "Mass drug administration (DEC/Albendazole/Ivermectin)",
      "Lymphedema hygiene & limb elevation"
    ],
    "country": "Kenya"
  },
  {
    "id": 15,
    "code": "KE-DIS-015",
    "slug": "rabies",
    "name": "Rabies",
    "category": "Infectious & Parasitic",
    "burden_or_status": "High Fatality if Untreated",
    "transmission_or_etiology": "Bite/saliva of rabid animal (dogs)",
    "common_symptoms": [
      "Hydrophobia",
      "Agitation",
      "Paresis",
      "Salivation",
      "Fever"
    ],
    "management_and_prevention": [
      "Immediate wound washing",
      "Post-exposure prophylaxis (PEP: RIG + rabies vaccine)",
      "Dog vaccination"
    ],
    "country": "Kenya"
  },
  {
    "id": 16,
    "code": "KE-DIS-016",
    "slug": "brucellosis",
    "name": "Brucellosis",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Moderate (Pastoral Areas)",
    "transmission_or_etiology": "Unpasteurized dairy / Infected livestock",
    "common_symptoms": [
      "Undulant fever",
      "Sweating",
      "Arthralgia",
      "Back pain",
      "Malaise"
    ],
    "management_and_prevention": [
      "Doxycycline + Rifampicin/Streptomycin",
      "Pasteurizing milk & animal vaccination"
    ],
    "country": "Kenya"
  },
  {
    "id": 17,
    "code": "KE-DIS-017",
    "slug": "rift_valley_fever",
    "name": "Rift Valley Fever",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Outbreak / Zoonotic",
    "transmission_or_etiology": "Mosquitoes / Infected animal tissues",
    "common_symptoms": [
      "Fever",
      "Headache",
      "Myalgia",
      "Retinitis",
      "Hemorrhagic signs in severe cases"
    ],
    "management_and_prevention": [
      "Supportive care",
      "Livestock vaccination & vector control",
      "Safe animal handling"
    ],
    "country": "Kenya"
  },
  {
    "id": 18,
    "code": "KE-DIS-018",
    "slug": "yellow_fever",
    "name": "Yellow Fever",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Surveillance / Epidemic Prone",
    "transmission_or_etiology": "Aedes mosquito bite",
    "common_symptoms": [
      "Acute fever",
      "Jaundice",
      "Bleeding",
      "Abdominal pain",
      "Renal dysfunction"
    ],
    "management_and_prevention": [
      "Yellow fever vaccination",
      "Mosquito control",
      "Supportive care"
    ],
    "country": "Kenya"
  },
  {
    "id": 19,
    "code": "KE-DIS-019",
    "slug": "dengue_fever",
    "name": "Dengue Fever",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Regional / Coastal",
    "transmission_or_etiology": "Aedes mosquito bite",
    "common_symptoms": [
      "High fever",
      "Severe retro-orbital headache",
      "Myalgia/arthralgia",
      "Rash"
    ],
    "management_and_prevention": [
      "Hydration & antipyretics (avoid NSAIDs/aspirin)",
      "Vector control"
    ],
    "country": "Kenya"
  },
  {
    "id": 20,
    "code": "KE-DIS-020",
    "slug": "chikungunya",
    "name": "Chikungunya",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Regional / Coastal",
    "transmission_or_etiology": "Aedes mosquito bite",
    "common_symptoms": [
      "Sudden fever",
      "Severe joint pain",
      "Headache",
      "Rash"
    ],
    "management_and_prevention": [
      "Analgesics",
      "Hydration",
      "Mosquito control"
    ],
    "country": "Kenya"
  },
  {
    "id": 21,
    "code": "KE-DIS-021",
    "slug": "african_trypanosomiasis_sleeping_sickness",
    "name": "African Trypanosomiasis (Sleeping Sickness)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Regional / Endemic",
    "transmission_or_etiology": "Tsetse fly bite",
    "common_symptoms": [
      "Fever",
      "Lymphadenopathy",
      "Sleep disturbances",
      "Neurological decline"
    ],
    "management_and_prevention": [
      "Antitrypanosomal therapy (Fexinidazole / Pentamidine / Melarsoprol)",
      "Tsetse control"
    ],
    "country": "Kenya"
  },
  {
    "id": 22,
    "code": "KE-DIS-022",
    "slug": "leprosy_hansen_s_disease",
    "name": "Leprosy (Hansen's Disease)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Low / Elimination Target",
    "transmission_or_etiology": "Prolonged respiratory/skin contact",
    "common_symptoms": [
      "Hypopigmented or erythematous skin patches with sensory loss",
      "Peripheral nerve thickening"
    ],
    "management_and_prevention": [
      "Multidrug therapy (MDT: Rifampicin, Dapsone, Clofazimine)",
      "Early detection & disability prevention"
    ],
    "country": "Kenya"
  },
  {
    "id": 23,
    "code": "KE-DIS-023",
    "slug": "trachoma",
    "name": "Trachoma",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Regional / Arid & Semi-Arid",
    "transmission_or_etiology": "Eye secretions / Flies / Fomites",
    "common_symptoms": [
      "Follicular/trachomatous inflammation",
      "Trichiasis (inturned eyelashes)",
      "Corneal opacity"
    ],
    "management_and_prevention": [
      "SAFE strategy (Surgery, Antibiotics-Azithromycin, Facial cleanliness, Environmental improvement)"
    ],
    "country": "Kenya"
  },
  {
    "id": 24,
    "code": "KE-DIS-024",
    "slug": "tungiasis_jiggers",
    "name": "Tungiasis (Jiggers)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Moderate (Vulnerable Communities)",
    "transmission_or_etiology": "Sand flea (Tunga penetrans) in soil/floors",
    "common_symptoms": [
      "Painful/itchy nodules usually on feet",
      "Secondary bacterial infection",
      "Difficulty walking"
    ],
    "management_and_prevention": [
      "Safe sterile extraction or antiparasitic dimeticone/topicals",
      "Sealed floors & footwear"
    ],
    "country": "Kenya"
  },
  {
    "id": 25,
    "code": "KE-DIS-025",
    "slug": "covid_19",
    "name": "COVID-19",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Endemic / Seasonal Waves",
    "transmission_or_etiology": "SARS-CoV-2 airborne/respiratory",
    "common_symptoms": [
      "Fever",
      "Dry cough",
      "Sore throat",
      "Loss of taste/smell",
      "Shortness of breath"
    ],
    "management_and_prevention": [
      "Vaccination",
      "Antivirals/supportive care",
      "Isolation & ventilation"
    ],
    "country": "Kenya"
  },
  {
    "id": 26,
    "code": "KE-DIS-026",
    "slug": "influenza_seasonal_flu",
    "name": "Influenza (Seasonal Flu)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Seasonal / High",
    "transmission_or_etiology": "Influenza A/B respiratory droplets",
    "common_symptoms": [
      "Sudden fever",
      "Cough",
      "Sore throat",
      "Body aches",
      "Fatigue"
    ],
    "management_and_prevention": [
      "Rest & hydration",
      "Antivirals for high-risk groups",
      "Annual flu vaccine for risk groups"
    ],
    "country": "Kenya"
  },
  {
    "id": 27,
    "code": "KE-DIS-027",
    "slug": "pneumonia_community_acquired",
    "name": "Pneumonia (Community-Acquired)",
    "category": "Respiratory",
    "burden_or_status": "High Morbidity & Mortality",
    "transmission_or_etiology": "Streptococcus pneumoniae, viruses, atypicals",
    "common_symptoms": [
      "Cough",
      "Fever",
      "Tachypnea",
      "Chest pain",
      "Shortness of breath"
    ],
    "management_and_prevention": [
      "Antibiotics (amoxicillin/azithromycin)",
      "Oxygen therapy",
      "PCV & Hib vaccination"
    ],
    "country": "Kenya"
  },
  {
    "id": 28,
    "code": "KE-DIS-028",
    "slug": "bronchiolitis",
    "name": "Bronchiolitis",
    "category": "Respiratory",
    "burden_or_status": "High in Infants (<2 yrs)",
    "transmission_or_etiology": "Respiratory syncytial virus (RSV)",
    "common_symptoms": [
      "Wheezing",
      "Cough",
      "Tachypnea",
      "Poor feeding",
      "Subcostal retractions"
    ],
    "management_and_prevention": [
      "Supportive hydration",
      "Supplemental oxygen",
      "Nasal suctioning"
    ],
    "country": "Kenya"
  },
  {
    "id": 29,
    "code": "KE-DIS-029",
    "slug": "bronchial_asthma",
    "name": "Bronchial Asthma",
    "category": "Respiratory",
    "burden_or_status": "High Chronic Burden",
    "transmission_or_etiology": "Allergens, cold air, smoke, exercise, infections",
    "common_symptoms": [
      "Wheezing",
      "Chest tightness",
      "Shortness of breath",
      "Cough (often nocturnal)"
    ],
    "management_and_prevention": [
      "Inhaled corticosteroids (ICS)",
      "Short-acting beta-agonists (SABA)",
      "Trigger avoidance & action plan"
    ],
    "country": "Kenya"
  },
  {
    "id": 30,
    "code": "KE-DIS-030",
    "slug": "chronic_obstructive_pulmonary_disease_copd",
    "name": "Chronic Obstructive Pulmonary Disease (COPD)",
    "category": "Respiratory",
    "burden_or_status": "Moderate-High",
    "transmission_or_etiology": "Tobacco smoke, biomass fuel smoke, air pollution",
    "common_symptoms": [
      "Chronic productive cough",
      "Progressive dyspnea",
      "Wheezing"
    ],
    "management_and_prevention": [
      "Smoking/biomass smoke cessation",
      "Bronchodilators",
      "Pulmonary rehabilitation & vaccinations"
    ],
    "country": "Kenya"
  },
  {
    "id": 31,
    "code": "KE-DIS-031",
    "slug": "acute_pharyngitis_tonsillitis",
    "name": "Acute Pharyngitis & Tonsillitis",
    "category": "Respiratory",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Viral or Group A Streptococcus",
    "common_symptoms": [
      "Sore throat",
      "Fever",
      "Painful swallowing",
      "Tonsillar exudate/enlargement"
    ],
    "management_and_prevention": [
      "Analgesics/antipyretics",
      "Antibiotics when streptococcal infection suspected"
    ],
    "country": "Kenya"
  },
  {
    "id": 32,
    "code": "KE-DIS-032",
    "slug": "acute_sinusitis",
    "name": "Acute Sinusitis",
    "category": "Respiratory",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Viral URI or secondary bacterial infection",
    "common_symptoms": [
      "Facial pain/pressure",
      "Nasal congestion",
      "Purulent nasal discharge",
      "Headache"
    ],
    "management_and_prevention": [
      "Symptomatic relief / saline irrigation",
      "Antibiotics if persistent/severe bacterial"
    ],
    "country": "Kenya"
  },
  {
    "id": 33,
    "code": "KE-DIS-033",
    "slug": "acute_bronchitis",
    "name": "Acute Bronchitis",
    "category": "Respiratory",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Mostly viral respiratory pathogens",
    "common_symptoms": [
      "Cough (dry or productive)",
      "Mild fever",
      "Chest discomfort",
      "Fatigue"
    ],
    "management_and_prevention": [
      "Symptomatic care",
      "Hydration",
      "Avoidance of irritants"
    ],
    "country": "Kenya"
  },
  {
    "id": 34,
    "code": "KE-DIS-034",
    "slug": "pleural_effusion",
    "name": "Pleural Effusion",
    "category": "Respiratory",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "TB, heart failure, pneumonia, malignancy",
    "common_symptoms": [
      "Pleuritic chest pain",
      "Shortness of breath",
      "Dry cough",
      "Dullness on percussion"
    ],
    "management_and_prevention": [
      "Treat underlying cause (e.g., anti-TB therapy)",
      "Diagnostic/therapeutic thoracentesis"
    ],
    "country": "Kenya"
  },
  {
    "id": 35,
    "code": "KE-DIS-035",
    "slug": "hypertension_essential",
    "name": "Hypertension (Essential)",
    "category": "Cardiovascular",
    "burden_or_status": "High & Rising NCD",
    "transmission_or_etiology": "Genetics, high salt diet, obesity, stress, age",
    "common_symptoms": [
      "Often asymptomatic",
      "Headache",
      "Dizziness",
      "Blurred vision in severe cases"
    ],
    "management_and_prevention": [
      "Lifestyle modification (low salt, exercise)",
      "Antihypertensives (ACEi/ARB, CCB, thiazides)",
      "Regular BP monitoring"
    ],
    "country": "Kenya"
  },
  {
    "id": 36,
    "code": "KE-DIS-036",
    "slug": "hypertensive_crisis_emergency",
    "name": "Hypertensive Crisis / Emergency",
    "category": "Cardiovascular",
    "burden_or_status": "Acute / High Risk",
    "transmission_or_etiology": "Uncontrolled hypertension, medication non-adherence",
    "common_symptoms": [
      "Severe BP elevation (>180/120 mmHg)",
      "Chest pain",
      "Dyspnea",
      "Neurological deficits"
    ],
    "management_and_prevention": [
      "Controlled BP reduction with IV/oral agents",
      "Target-organ protection"
    ],
    "country": "Kenya"
  },
  {
    "id": 37,
    "code": "KE-DIS-037",
    "slug": "ischemic_heart_disease_angina",
    "name": "Ischemic Heart Disease / Angina",
    "category": "Cardiovascular",
    "burden_or_status": "Rising NCD",
    "transmission_or_etiology": "Atherosclerosis of coronary arteries",
    "common_symptoms": [
      "Chest pressure/angina",
      "Shortness of breath on exertion",
      "Radiating arm/jaw pain"
    ],
    "management_and_prevention": [
      "Antiplatelets, statins, beta-blockers/nitrates",
      "Risk factor control",
      "Revascularization referral"
    ],
    "country": "Kenya"
  },
  {
    "id": 38,
    "code": "KE-DIS-038",
    "slug": "acute_myocardial_infarction",
    "name": "Acute Myocardial Infarction",
    "category": "Cardiovascular",
    "burden_or_status": "Critical Emergency",
    "transmission_or_etiology": "Acute coronary artery occlusion",
    "common_symptoms": [
      "Severe crushing chest pain",
      "Sweating",
      "Nausea",
      "Shortness of breath"
    ],
    "management_and_prevention": [
      "Emergency reperfusion/thrombolysis",
      "Aspirin, anticoagulants, oxygen, intensive care"
    ],
    "country": "Kenya"
  },
  {
    "id": 39,
    "code": "KE-DIS-039",
    "slug": "congestive_heart_failure",
    "name": "Congestive Heart Failure",
    "category": "Cardiovascular",
    "burden_or_status": "Moderate-High",
    "transmission_or_etiology": "Hypertension, rheumatic heart disease, IHD, cardiomyopathy",
    "common_symptoms": [
      "Orthopnea",
      "Paroxysmal nocturnal dyspnea",
      "Edema of lower limbs",
      "Fatigue"
    ],
    "management_and_prevention": [
      "Diuretics, ACEi/ARNI, beta-blockers, MRAs",
      "Salt/fluid management"
    ],
    "country": "Kenya"
  },
  {
    "id": 40,
    "code": "KE-DIS-040",
    "slug": "acute_rheumatic_fever",
    "name": "Acute Rheumatic Fever",
    "category": "Cardiovascular",
    "burden_or_status": "Preventable / Moderate",
    "transmission_or_etiology": "Untreated Group A Streptococcal pharyngitis",
    "common_symptoms": [
      "Migratory polyarthritis",
      "Carditis",
      "Sydenham chorea",
      "Erythema marginatum",
      "Subcutaneous nodules"
    ],
    "management_and_prevention": [
      "Benzathine penicillin G",
      "Anti-inflammatory therapy",
      "Secondary antibiotic prophylaxis"
    ],
    "country": "Kenya"
  },
  {
    "id": 41,
    "code": "KE-DIS-041",
    "slug": "rheumatic_valvular_heart_disease",
    "name": "Rheumatic Valvular Heart Disease",
    "category": "Cardiovascular",
    "burden_or_status": "Moderate-High",
    "transmission_or_etiology": "Sequelae of acute rheumatic fever",
    "common_symptoms": [
      "Dyspnea on exertion",
      "Palpitations",
      "Heart murmurs",
      "Edema"
    ],
    "management_and_prevention": [
      "Long-term penicillin prophylaxis",
      "Heart failure/arrhythmia management",
      "Valve repair/replacement"
    ],
    "country": "Kenya"
  },
  {
    "id": 42,
    "code": "KE-DIS-042",
    "slug": "deep_vein_thrombosis_dvt",
    "name": "Deep Vein Thrombosis (DVT)",
    "category": "Cardiovascular",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Immobility, surgery, pregnancy, malignancy, trauma",
    "common_symptoms": [
      "Unilateral leg swelling",
      "Pain or tenderness",
      "Warmth",
      "Erythema"
    ],
    "management_and_prevention": [
      "Anticoagulation therapy",
      "Compression stockings",
      "Early mobilization"
    ],
    "country": "Kenya"
  },
  {
    "id": 43,
    "code": "KE-DIS-043",
    "slug": "pulmonary_embolism",
    "name": "Pulmonary Embolism",
    "category": "Cardiovascular",
    "burden_or_status": "Critical Emergency",
    "transmission_or_etiology": "Thromboembolism from deep veins",
    "common_symptoms": [
      "Sudden dyspnea",
      "Pleuritic chest pain",
      "Tachycardia",
      "Hypoxia",
      "Hemoptysis"
    ],
    "management_and_prevention": [
      "Emergency anticoagulation/thrombolysis",
      "Oxygen & hemodynamic support"
    ],
    "country": "Kenya"
  },
  {
    "id": 44,
    "code": "KE-DIS-044",
    "slug": "peripheral_artery_disease",
    "name": "Peripheral Artery Disease",
    "category": "Cardiovascular",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Atherosclerosis, diabetes, smoking",
    "common_symptoms": [
      "Intermittent claudication",
      "Cool extremities",
      "Weak peripheral pulses",
      "Non-healing foot ulcers"
    ],
    "management_and_prevention": [
      "Supervised exercise",
      "Antiplatelets & statins",
      "Foot care & vascular referral"
    ],
    "country": "Kenya"
  },
  {
    "id": 45,
    "code": "KE-DIS-045",
    "slug": "ischaemic_stroke",
    "name": "Ischaemic Stroke",
    "category": "Neurological",
    "burden_or_status": "High Morbidity & Disability",
    "transmission_or_etiology": "Cerebral thrombosis or embolism, hypertension, AF",
    "common_symptoms": [
      "Sudden focal weakness/hemiparesis",
      "Speech difficulty",
      "Facial droop",
      "Vision loss"
    ],
    "management_and_prevention": [
      "Acute stroke care & thrombolysis/thrombectomy if eligible",
      "Secondary prevention",
      "Rehabilitation"
    ],
    "country": "Kenya"
  },
  {
    "id": 46,
    "code": "KE-DIS-046",
    "slug": "haemorrhagic_stroke",
    "name": "Haemorrhagic Stroke",
    "category": "Neurological",
    "burden_or_status": "High Fatality",
    "transmission_or_etiology": "Uncontrolled hypertension, vascular malformations, coagulopathy",
    "common_symptoms": [
      "Sudden severe headache",
      "Vomiting",
      "Altered consciousness",
      "Focal deficits"
    ],
    "management_and_prevention": [
      "BP control & neurosurgical evaluation",
      "Airway/ICP management",
      "Rehabilitation"
    ],
    "country": "Kenya"
  },
  {
    "id": 47,
    "code": "KE-DIS-047",
    "slug": "epilepsy_seizure_disorder",
    "name": "Epilepsy / Seizure Disorder",
    "category": "Neurological",
    "burden_or_status": "Moderate-High",
    "transmission_or_etiology": "Perinatal injury, CNS infections, trauma, genetics, idiopathic",
    "common_symptoms": [
      "Recurrent unprovoked seizures",
      "Convulsions",
      "Post-ictal confusion"
    ],
    "management_and_prevention": [
      "Antiepileptic drugs (carbamazepine, sodium valproate, levetiracetam)",
      "Seizure safety & adherence"
    ],
    "country": "Kenya"
  },
  {
    "id": 48,
    "code": "KE-DIS-048",
    "slug": "bacterial_meningitis_non_meningococcal",
    "name": "Bacterial Meningitis (Non-meningococcal)",
    "category": "Neurological",
    "burden_or_status": "Critical Emergency",
    "transmission_or_etiology": "Streptococcus pneumoniae, Haemophilus influenzae",
    "common_symptoms": [
      "Fever",
      "Neck stiffness",
      "Headache",
      "Altered mental state",
      "Seizures"
    ],
    "management_and_prevention": [
      "Prompt empirical IV antibiotics + dexamethasone",
      "Supportive care",
      "Vaccination"
    ],
    "country": "Kenya"
  },
  {
    "id": 49,
    "code": "KE-DIS-049",
    "slug": "migraine",
    "name": "Migraine",
    "category": "Neurological",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Neurovascular mechanisms, triggers, genetics",
    "common_symptoms": [
      "Throbbing unilateral headache",
      "Nausea/vomiting",
      "Photophobia",
      "Phonophobia"
    ],
    "management_and_prevention": [
      "Triptans/NSAIDs/antiemetics for acute attacks",
      "Preventive therapy if frequent"
    ],
    "country": "Kenya"
  },
  {
    "id": 50,
    "code": "KE-DIS-050",
    "slug": "tension_type_headache",
    "name": "Tension-Type Headache",
    "category": "Neurological",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Stress, muscle strain, fatigue, dehydration",
    "common_symptoms": [
      "Bilateral pressing/tightening mild-to-moderate headache",
      "Scalp/neck tenderness"
    ],
    "management_and_prevention": [
      "Analgesics",
      "Stress management",
      "Sleep & hydration"
    ],
    "country": "Kenya"
  },
  {
    "id": 51,
    "code": "KE-DIS-051",
    "slug": "peripheral_neuropathy",
    "name": "Peripheral Neuropathy",
    "category": "Neurological",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Diabetes mellitus, HIV, nutritional deficiencies (B12), alcohol",
    "common_symptoms": [
      "Numbness",
      "Tingling/paresthesia",
      "Burning pain in feet/hands"
    ],
    "management_and_prevention": [
      "Glycemic/underlying cause control",
      "Neuropathic pain agents (amitriptyline, gabapentin)",
      "Foot protection"
    ],
    "country": "Kenya"
  },
  {
    "id": 52,
    "code": "KE-DIS-052",
    "slug": "cerebral_palsy",
    "name": "Cerebral Palsy",
    "category": "Neurological",
    "burden_or_status": "Developmental / Chronic",
    "transmission_or_etiology": "Perinatal hypoxia, prematurity, birth trauma, neonatal infections",
    "common_symptoms": [
      "Abnormal muscle tone",
      "Motor delay",
      "Spasticity or ataxia",
      "Associated speech/seizure issues"
    ],
    "management_and_prevention": [
      "Multidisciplinary physiotherapy & occupational therapy",
      "Spasticity management",
      "Assistive devices"
    ],
    "country": "Kenya"
  },
  {
    "id": 53,
    "code": "KE-DIS-053",
    "slug": "type_1_diabetes_mellitus",
    "name": "Type 1 Diabetes Mellitus",
    "category": "Endocrine & Metabolic",
    "burden_or_status": "Chronic",
    "transmission_or_etiology": "Autoimmune beta-cell destruction",
    "common_symptoms": [
      "Polyuria",
      "Polydipsia",
      "Unexplained weight loss",
      "Fatigue"
    ],
    "management_and_prevention": [
      "Lifelong insulin therapy",
      "Blood glucose monitoring",
      "Nutrition & DKA prevention"
    ],
    "country": "Kenya"
  },
  {
    "id": 54,
    "code": "KE-DIS-054",
    "slug": "type_2_diabetes_mellitus",
    "name": "Type 2 Diabetes Mellitus",
    "category": "Endocrine & Metabolic",
    "burden_or_status": "High & Rising NCD",
    "transmission_or_etiology": "Insulin resistance, obesity, sedentary lifestyle, genetics",
    "common_symptoms": [
      "Increased thirst & urination",
      "Fatigue",
      "Blurred vision",
      "Slow-healing wounds"
    ],
    "management_and_prevention": [
      "Diet & physical activity",
      "Metformin and other oral/injectable hypoglycemics",
      "Cardiorenal & eye screening"
    ],
    "country": "Kenya"
  },
  {
    "id": 55,
    "code": "KE-DIS-055",
    "slug": "diabetic_ketoacidosis_dka",
    "name": "Diabetic Ketoacidosis (DKA)",
    "category": "Endocrine & Metabolic",
    "burden_or_status": "Acute Life-Threatening",
    "transmission_or_etiology": "Insulin deficiency, infection, missed insulin",
    "common_symptoms": [
      "Nausea/vomiting",
      "Abdominal pain",
      "Kussmaul breathing",
      "Fruity breath",
      "Confusion"
    ],
    "management_and_prevention": [
      "IV fluids",
      "IV insulin infusion",
      "Potassium & electrolyte correction",
      "Treat precipitating cause"
    ],
    "country": "Kenya"
  },
  {
    "id": 56,
    "code": "KE-DIS-056",
    "slug": "hypothyroidism",
    "name": "Hypothyroidism",
    "category": "Endocrine & Metabolic",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Autoimmune thyroiditis, iodine deficiency, post-thyroidectomy",
    "common_symptoms": [
      "Fatigue",
      "Weight gain",
      "Cold intolerance",
      "Constipation",
      "Dry skin"
    ],
    "management_and_prevention": [
      "Levothyroxine replacement therapy",
      "Periodic TSH monitoring"
    ],
    "country": "Kenya"
  },
  {
    "id": 57,
    "code": "KE-DIS-057",
    "slug": "hyperthyroidism_thyrotoxicosis",
    "name": "Hyperthyroidism / Thyrotoxicosis",
    "category": "Endocrine & Metabolic",
    "burden_or_status": "Low-Moderate",
    "transmission_or_etiology": "Graves' disease, toxic nodular goiter",
    "common_symptoms": [
      "Weight loss despite appetite",
      "Palpitations",
      "Heat intolerance",
      "Tremor",
      "Anxiety"
    ],
    "management_and_prevention": [
      "Antithyroid drugs (carbimazole/PTU)",
      "Beta-blockers for symptoms",
      "Radioiodine or surgery"
    ],
    "country": "Kenya"
  },
  {
    "id": 58,
    "code": "KE-DIS-058",
    "slug": "goitre_endemic_nodular",
    "name": "Goitre (Endemic / Nodular)",
    "category": "Endocrine & Metabolic",
    "burden_or_status": "Regional / Moderate",
    "transmission_or_etiology": "Iodine deficiency, thyroid nodules, goitrogens",
    "common_symptoms": [
      "Neck swelling",
      "Compressional dysphagia or dyspnea if large"
    ],
    "management_and_prevention": [
      "Iodized salt",
      "Levothyroxine or surgical/medical evaluation as indicated"
    ],
    "country": "Kenya"
  },
  {
    "id": 59,
    "code": "KE-DIS-059",
    "slug": "dyslipidemia",
    "name": "Dyslipidemia",
    "category": "Endocrine & Metabolic",
    "burden_or_status": "Rising NCD",
    "transmission_or_etiology": "Diet high in saturated fats, genetics, diabetes, obesity",
    "common_symptoms": [
      "Usually asymptomatic",
      "Detected on lipid panel",
      "Xanthomas in severe cases"
    ],
    "management_and_prevention": [
      "Dietary & lifestyle modification",
      "Statin therapy based on cardiovascular risk"
    ],
    "country": "Kenya"
  },
  {
    "id": 60,
    "code": "KE-DIS-060",
    "slug": "gout_hyperuricemia",
    "name": "Gout / Hyperuricemia",
    "category": "Endocrine & Metabolic",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Elevated serum uric acid, purine-rich diet, alcohol, renal impairment",
    "common_symptoms": [
      "Sudden painful swollen joint (classic 1st MTP)",
      "Erythema",
      "Warmth"
    ],
    "management_and_prevention": [
      "NSAIDs, colchicine, or corticosteroids for acute flare",
      "Urate-lowering therapy (allopurinol) for chronic gout"
    ],
    "country": "Kenya"
  },
  {
    "id": 61,
    "code": "KE-DIS-061",
    "slug": "acute_gastroenteritis",
    "name": "Acute Gastroenteritis",
    "category": "Gastrointestinal",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Rotavirus, norovirus, bacteria, foodborne toxins",
    "common_symptoms": [
      "Watery diarrhea",
      "Vomiting",
      "Abdominal cramps",
      "Low-grade fever"
    ],
    "management_and_prevention": [
      "Oral rehydration therapy (ORS) + zinc in children",
      "Hand hygiene & safe food/water"
    ],
    "country": "Kenya"
  },
  {
    "id": 62,
    "code": "KE-DIS-062",
    "slug": "peptic_ulcer_disease",
    "name": "Peptic Ulcer Disease",
    "category": "Gastrointestinal",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Helicobacter pylori, NSAID use, smoking, stress",
    "common_symptoms": [
      "Epigastric burning/gnawing pain",
      "Bloating",
      "Nausea",
      "Relief or worsening with food"
    ],
    "management_and_prevention": [
      "Proton pump inhibitors (PPIs)",
      "H. pylori eradication therapy",
      "Avoid NSAIDs & smoking"
    ],
    "country": "Kenya"
  },
  {
    "id": 63,
    "code": "KE-DIS-063",
    "slug": "gastritis",
    "name": "Gastritis",
    "category": "Gastrointestinal",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "H. pylori, NSAIDs, alcohol, bile reflux, stress",
    "common_symptoms": [
      "Upper abdominal discomfort",
      "Nausea",
      "Indigestion",
      "Fullness"
    ],
    "management_and_prevention": [
      "PPIs/H2 blockers/antacids",
      "Remove offending agents (NSAIDs, alcohol)"
    ],
    "country": "Kenya"
  },
  {
    "id": 64,
    "code": "KE-DIS-064",
    "slug": "gastro_oesophageal_reflux_disease_gord",
    "name": "Gastro-Oesophageal Reflux Disease (GORD)",
    "category": "Gastrointestinal",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Lower esophageal sphincter relaxation, hiatal hernia, diet/obesity",
    "common_symptoms": [
      "Heartburn",
      "Acid regurgitation",
      "Epigastric discomfort",
      "Chronic cough"
    ],
    "management_and_prevention": [
      "Lifestyle changes (elevate head, avoid late meals)",
      "PPIs or H2 receptor antagonists"
    ],
    "country": "Kenya"
  },
  {
    "id": 65,
    "code": "KE-DIS-065",
    "slug": "chronic_hepatitis_b",
    "name": "Chronic Hepatitis B",
    "category": "Gastrointestinal & Hepatic",
    "burden_or_status": "Moderate-High",
    "transmission_or_etiology": "Hepatitis B virus (perinatal, blood, sexual)",
    "common_symptoms": [
      "Often asymptomatic until advanced",
      "Fatigue",
      "Jaundice",
      "Ascites/cirrhosis signs"
    ],
    "management_and_prevention": [
      "Birth-dose & infant HBV vaccination",
      "Antiviral therapy (tenofovir/entecavir) when indicated",
      "Liver monitoring"
    ],
    "country": "Kenya"
  },
  {
    "id": 66,
    "code": "KE-DIS-066",
    "slug": "chronic_hepatitis_c",
    "name": "Chronic Hepatitis C",
    "category": "Gastrointestinal & Hepatic",
    "burden_or_status": "Low-Moderate",
    "transmission_or_etiology": "Hepatitis C virus (blood exposure, unsafe injections)",
    "common_symptoms": [
      "Often asymptomatic",
      "Fatigue",
      "Jaundice or chronic liver disease signs"
    ],
    "management_and_prevention": [
      "Direct-acting antivirals (DAAs)",
      "Safe injection & blood screening"
    ],
    "country": "Kenya"
  },
  {
    "id": 67,
    "code": "KE-DIS-067",
    "slug": "acute_viral_hepatitis_a_e",
    "name": "Acute Viral Hepatitis A / E",
    "category": "Gastrointestinal & Hepatic",
    "burden_or_status": "Outbreak / Moderate",
    "transmission_or_etiology": "Fecal-oral (HAV, HEV via contaminated water)",
    "common_symptoms": [
      "Jaundice",
      "Dark urine",
      "Nausea/vomiting",
      "Right upper quadrant pain",
      "Fever"
    ],
    "management_and_prevention": [
      "Supportive hydration & rest",
      "Safe water & sanitation",
      "HEV care in pregnancy"
    ],
    "country": "Kenya"
  },
  {
    "id": 68,
    "code": "KE-DIS-068",
    "slug": "liver_cirrhosis",
    "name": "Liver Cirrhosis",
    "category": "Gastrointestinal & Hepatic",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Chronic hepatitis B/C, alcohol-associated liver disease, NAFLD",
    "common_symptoms": [
      "Jaundice",
      "Ascites",
      "Lower limb edema",
      "Easy bruising",
      "Hepatic encephalopathy"
    ],
    "management_and_prevention": [
      "Treat underlying cause",
      "Diuretics/paracentesis for ascites",
      "Avoid hepatotoxins & alcohol"
    ],
    "country": "Kenya"
  },
  {
    "id": 69,
    "code": "KE-DIS-069",
    "slug": "constipation",
    "name": "Constipation",
    "category": "Gastrointestinal",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Low dietary fiber, low fluid intake, low activity, medications",
    "common_symptoms": [
      "Infrequent bowel movements",
      "Hard stools",
      "Straining",
      "Abdominal bloating"
    ],
    "management_and_prevention": [
      "High-fiber diet",
      "Adequate fluids & physical activity",
      "Osmotic/bulk laxatives if needed"
    ],
    "country": "Kenya"
  },
  {
    "id": 70,
    "code": "KE-DIS-070",
    "slug": "hemorrhoids_piles",
    "name": "Hemorrhoids (Piles)",
    "category": "Gastrointestinal",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Straining, constipation, pregnancy, prolonged sitting",
    "common_symptoms": [
      "Painless bright red rectal bleeding",
      "Anal swelling/prolapse",
      "Discomfort or itching"
    ],
    "management_and_prevention": [
      "Fiber & hydration",
      "Sitz baths & topical care",
      "Medical/surgical procedures if refractory"
    ],
    "country": "Kenya"
  },
  {
    "id": 71,
    "code": "KE-DIS-071",
    "slug": "appendicitis_acute",
    "name": "Appendicitis (Acute)",
    "category": "Gastrointestinal",
    "burden_or_status": "Surgical Emergency",
    "transmission_or_etiology": "Luminal obstruction and secondary infection",
    "common_symptoms": [
      "Periumbilical pain migrating to right lower quadrant",
      "Anorexia",
      "Nausea/vomiting",
      "Fever"
    ],
    "management_and_prevention": [
      "Prompt surgical appendectomy",
      "Perioperative antibiotics & IV fluids"
    ],
    "country": "Kenya"
  },
  {
    "id": 72,
    "code": "KE-DIS-072",
    "slug": "cholecystitis_gallstones",
    "name": "Cholecystitis / Gallstones",
    "category": "Gastrointestinal",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Cholesterol/pigment gallstones, biliary stasis",
    "common_symptoms": [
      "Right upper quadrant pain (often postprandial)",
      "Nausea/vomiting",
      "Fever"
    ],
    "management_and_prevention": [
      "Analgesia, IV fluids, antibiotics if infected",
      "Cholecystectomy"
    ],
    "country": "Kenya"
  },
  {
    "id": 73,
    "code": "KE-DIS-073",
    "slug": "iron_deficiency_anaemia",
    "name": "Iron Deficiency Anaemia",
    "category": "Haematologic",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Inadequate dietary iron, blood loss (menstruation, hookworm, GI bleed), pregnancy",
    "common_symptoms": [
      "Fatigue",
      "Pallor",
      "Dizziness",
      "Shortness of breath",
      "Pica"
    ],
    "management_and_prevention": [
      "Oral iron salts + vitamin C",
      "Treat underlying blood loss/parasites",
      "Iron-rich diet"
    ],
    "country": "Kenya"
  },
  {
    "id": 74,
    "code": "KE-DIS-074",
    "slug": "sickle_cell_disease",
    "name": "Sickle Cell Disease",
    "category": "Haematologic",
    "burden_or_status": "Regional / Western & Coastal Kenya",
    "transmission_or_etiology": "Inherited hemoglobin S mutation (autosomal recessive)",
    "common_symptoms": [
      "Vaso-occlusive bone/joint pain crises",
      "Chronic hemolytic anemia",
      "Jaundice",
      "High infection risk"
    ],
    "management_and_prevention": [
      "Hydroxyurea",
      "Folic acid",
      "Pneumococcal/meningococcal prophylaxis & vaccines",
      "Hydration & pain control"
    ],
    "country": "Kenya"
  },
  {
    "id": 75,
    "code": "KE-DIS-075",
    "slug": "megaloblastic_anaemia_b12_folate_deficiency",
    "name": "Megaloblastic Anaemia (B12 / Folate Deficiency)",
    "category": "Haematologic",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Dietary deficiency, malabsorption, pregnancy",
    "common_symptoms": [
      "Fatigue",
      "Pallor",
      "Glossitis",
      "Paresthesia/neuropathy (B12)"
    ],
    "management_and_prevention": [
      "Vitamin B12 and/or folic acid supplementation",
      "Dietary correction"
    ],
    "country": "Kenya"
  },
  {
    "id": 76,
    "code": "KE-DIS-076",
    "slug": "thrombocytopenia",
    "name": "Thrombocytopenia",
    "category": "Haematologic",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Infections, immune thrombocytopenia, bone marrow disorders, medications",
    "common_symptoms": [
      "Petechiae",
      "Easy bruising",
      "Epistaxis",
      "Gum bleeding"
    ],
    "management_and_prevention": [
      "Treat underlying cause",
      "Corticosteroids/IVIG if immune-mediated",
      "Platelet transfusion if severe bleeding"
    ],
    "country": "Kenya"
  },
  {
    "id": 77,
    "code": "KE-DIS-077",
    "slug": "lower_urinary_tract_infection_cystitis",
    "name": "Lower Urinary Tract Infection (Cystitis)",
    "category": "Genito-Urinary & Renal",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Ascending bacteria (commonly E. coli)",
    "common_symptoms": [
      "Dysuria",
      "Frequency",
      "Urgency",
      "Suprapubic discomfort"
    ],
    "management_and_prevention": [
      "Short-course targeted antibiotics (nitrofurantoin/trimethoprim/fosfomycin)",
      "Hydration"
    ],
    "country": "Kenya"
  },
  {
    "id": 78,
    "code": "KE-DIS-078",
    "slug": "upper_urinary_tract_infection_acute_pyelonephritis",
    "name": "Upper Urinary Tract Infection (Acute Pyelonephritis)",
    "category": "Genito-Urinary & Renal",
    "burden_or_status": "Moderate-High",
    "transmission_or_etiology": "Ascending kidney infection",
    "common_symptoms": [
      "Fever",
      "Flank/costovertebral angle pain",
      "Nausea/vomiting",
      "Dysuria/frequency"
    ],
    "management_and_prevention": [
      "Prompt antibiotics (oral or IV depending on severity)",
      "Hydration & renal monitoring"
    ],
    "country": "Kenya"
  },
  {
    "id": 79,
    "code": "KE-DIS-079",
    "slug": "chronic_kidney_disease_ckd",
    "name": "Chronic Kidney Disease (CKD)",
    "category": "Genito-Urinary & Renal",
    "burden_or_status": "Rising NCD",
    "transmission_or_etiology": "Hypertension, diabetes mellitus, glomerulonephritis, nephrotoxins",
    "common_symptoms": [
      "Edema",
      "Fatigue",
      "Hypertension",
      "Nocturia",
      "Uremic symptoms in late stages"
    ],
    "management_and_prevention": [
      "BP & glycemic control",
      "ACEi/ARB therapy",
      "Nephrology care, dialysis or transplant in ESRD"
    ],
    "country": "Kenya"
  },
  {
    "id": 80,
    "code": "KE-DIS-080",
    "slug": "acute_kidney_injury_aki",
    "name": "Acute Kidney Injury (AKI)",
    "category": "Genito-Urinary & Renal",
    "burden_or_status": "Acute / High Risk",
    "transmission_or_etiology": "Dehydration/sepsis, nephrotoxic drugs, obstruction, glomerulonephritis",
    "common_symptoms": [
      "Oliguria/anuria",
      "Fluid overload",
      "Nausea",
      "Electrolyte/acid-base disturbances"
    ],
    "management_and_prevention": [
      "Reverse underlying cause & restore volume",
      "Avoid nephrotoxins",
      "Dialysis if refractory"
    ],
    "country": "Kenya"
  },
  {
    "id": 81,
    "code": "KE-DIS-081",
    "slug": "kidney_stones_nephrolithiasis",
    "name": "Kidney Stones (Nephrolithiasis)",
    "category": "Genito-Urinary & Renal",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Dehydration, high calcium/oxalate/urate, metabolic factors",
    "common_symptoms": [
      "Severe colicky flank pain radiating to groin",
      "Hematuria",
      "Nausea/vomiting"
    ],
    "management_and_prevention": [
      "Analgesia & hydration",
      "Medical expulsive therapy or urological intervention"
    ],
    "country": "Kenya"
  },
  {
    "id": 82,
    "code": "KE-DIS-082",
    "slug": "benign_prostatic_hyperplasia_bph",
    "name": "Benign Prostatic Hyperplasia (BPH)",
    "category": "Genito-Urinary & Renal",
    "burden_or_status": "Common in Older Men",
    "transmission_or_etiology": "Age-related prostatic stromal/epithelial proliferation",
    "common_symptoms": [
      "Weak stream",
      "Hesitancy",
      "Nocturia",
      "Incomplete emptying",
      "Frequency"
    ],
    "management_and_prevention": [
      "Alpha-blockers (tamsulosin), 5-alpha reductase inhibitors",
      "Surgical/minimally invasive options if needed"
    ],
    "country": "Kenya"
  },
  {
    "id": 83,
    "code": "KE-DIS-083",
    "slug": "pelvic_inflammatory_disease_pid",
    "name": "Pelvic Inflammatory Disease (PID)",
    "category": "Reproductive & Sexual Health",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Ascending STI pathogens (Chlamydia, Gonorrhoea, anaerobes)",
    "common_symptoms": [
      "Lower abdominal/pelvic pain",
      "Abnormal vaginal discharge",
      "Fever",
      "Dyspareunia"
    ],
    "management_and_prevention": [
      "Empiric broad-spectrum antibiotics",
      "Partner testing & treatment",
      "Safe sex education"
    ],
    "country": "Kenya"
  },
  {
    "id": 84,
    "code": "KE-DIS-084",
    "slug": "gonorrhoea",
    "name": "Gonorrhoea",
    "category": "Reproductive & Sexual Health",
    "burden_or_status": "Common STI",
    "transmission_or_etiology": "Neisseria gonorrhoeae",
    "common_symptoms": [
      "Urethral or vaginal discharge",
      "Dysuria",
      "Pelvic pain"
    ],
    "management_and_prevention": [
      "Ceftriaxone + azithromycin/doxycycline per guidelines",
      "Partner treatment",
      "Condom use"
    ],
    "country": "Kenya"
  },
  {
    "id": 85,
    "code": "KE-DIS-085",
    "slug": "chlamydia_trachomatis_infection",
    "name": "Chlamydia Trachomatis Infection",
    "category": "Reproductive & Sexual Health",
    "burden_or_status": "Common STI",
    "transmission_or_etiology": "Chlamydia trachomatis",
    "common_symptoms": [
      "Often asymptomatic",
      "Urethral/cervical discharge",
      "Dysuria",
      "Intermenstrual bleeding"
    ],
    "management_and_prevention": [
      "Doxycycline or azithromycin",
      "Partner treatment",
      "STI screening"
    ],
    "country": "Kenya"
  },
  {
    "id": 86,
    "code": "KE-DIS-086",
    "slug": "syphilis",
    "name": "Syphilis",
    "category": "Reproductive & Sexual Health",
    "burden_or_status": "Moderate STI",
    "transmission_or_etiology": "Treponema pallidum",
    "common_symptoms": [
      "Painless chancre (primary)",
      "Rash including palms/soles (secondary)",
      "Latent/tertiary complications"
    ],
    "management_and_prevention": [
      "Benzathine penicillin G",
      "Antenatal syphilis screening & partner treatment"
    ],
    "country": "Kenya"
  },
  {
    "id": 87,
    "code": "KE-DIS-087",
    "slug": "vulvovaginal_candidiasis",
    "name": "Vulvovaginal Candidiasis",
    "category": "Reproductive & Sexual Health",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Candida albicans overgrowth",
    "common_symptoms": [
      "Thick curd-like vaginal discharge",
      "Vulvar pruritus",
      "Irritation/dysuria"
    ],
    "management_and_prevention": [
      "Topical or oral antifungals (clotrimazole, fluconazole)",
      "Breathable cotton clothing"
    ],
    "country": "Kenya"
  },
  {
    "id": 88,
    "code": "KE-DIS-088",
    "slug": "bacterial_vaginosis",
    "name": "Bacterial Vaginosis",
    "category": "Reproductive & Sexual Health",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Vaginal microbiome imbalance (Gardnerella, anaerobes)",
    "common_symptoms": [
      "Thin grayish-white discharge",
      "Fishy odor",
      "Mild irritation"
    ],
    "management_and_prevention": [
      "Metronidazole or clindamycin (oral or vaginal)"
    ],
    "country": "Kenya"
  },
  {
    "id": 89,
    "code": "KE-DIS-089",
    "slug": "dysmenorrhea",
    "name": "Dysmenorrhea",
    "category": "Reproductive & Sexual Health",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Prostaglandin-mediated uterine contractions, endometriosis",
    "common_symptoms": [
      "Lower abdominal cramping around menstruation",
      "Backache",
      "Nausea"
    ],
    "management_and_prevention": [
      "NSAIDs",
      "Heat therapy",
      "Hormonal contraceptives if appropriate"
    ],
    "country": "Kenya"
  },
  {
    "id": 90,
    "code": "KE-DIS-090",
    "slug": "polycystic_ovary_syndrome_pcos",
    "name": "Polycystic Ovary Syndrome (PCOS)",
    "category": "Reproductive & Sexual Health",
    "burden_or_status": "Common Endocrine-Reproductive",
    "transmission_or_etiology": "Insulin resistance, hyperandrogenism, ovulatory dysfunction",
    "common_symptoms": [
      "Irregular/oligomenorrhea",
      "Hirsutism",
      "Acne",
      "Weight gain",
      "Subfertility"
    ],
    "management_and_prevention": [
      "Lifestyle & weight management",
      "Hormonal regulation or metformin",
      "Metabolic screening"
    ],
    "country": "Kenya"
  },
  {
    "id": 91,
    "code": "KE-DIS-091",
    "slug": "pre_eclampsia_eclampsia",
    "name": "Pre-eclampsia / Eclampsia",
    "category": "Maternal & Perinatal",
    "burden_or_status": "High Risk Obstetric",
    "transmission_or_etiology": "Abnormal placentation, endothelial dysfunction in pregnancy",
    "common_symptoms": [
      "Hypertension after 20 weeks",
      "Proteinuria",
      "Headache/visual changes",
      "Seizures (eclampsia)"
    ],
    "management_and_prevention": [
      "Antihypertensives & magnesium sulfate for seizure prophylaxis/control",
      "Timely delivery & obstetric care"
    ],
    "country": "Kenya"
  },
  {
    "id": 92,
    "code": "KE-DIS-092",
    "slug": "gestational_diabetes_mellitus",
    "name": "Gestational Diabetes Mellitus",
    "category": "Maternal & Perinatal",
    "burden_or_status": "Moderate Obstetric",
    "transmission_or_etiology": "Pregnancy-induced insulin resistance",
    "common_symptoms": [
      "Hyperglycemia detected in pregnancy",
      "Increased thirst/urination",
      "Fetal macrosomia risk"
    ],
    "management_and_prevention": [
      "Medical nutrition therapy & exercise",
      "Insulin or metformin when targets not met",
      "Postpartum glucose testing"
    ],
    "country": "Kenya"
  },
  {
    "id": 93,
    "code": "KE-DIS-093",
    "slug": "postpartum_haemorrhage_pph",
    "name": "Postpartum Haemorrhage (PPH)",
    "category": "Maternal & Perinatal",
    "burden_or_status": "Critical Obstetric Emergency",
    "transmission_or_etiology": "Uterine atony, retained placenta, genital tract trauma, coagulopathy",
    "common_symptoms": [
      "Excessive bleeding after childbirth (>=500 mL)",
      "Tachycardia",
      "Hypotension"
    ],
    "management_and_prevention": [
      "Uterotonics (oxytocin), uterine massage, tranexamic acid",
      "Fluid/blood resuscitation & surgical control"
    ],
    "country": "Kenya"
  },
  {
    "id": 94,
    "code": "KE-DIS-094",
    "slug": "neonatal_sepsis",
    "name": "Neonatal Sepsis",
    "category": "Maternal & Perinatal",
    "burden_or_status": "High Neonatal Risk",
    "transmission_or_etiology": "Perinatal or postnatal bacterial/viral infection",
    "common_symptoms": [
      "Poor feeding",
      "Lethargy or irritability",
      "Temperature instability",
      "Respiratory distress"
    ],
    "management_and_prevention": [
      "Prompt hospital admission",
      "IV ampicillin + gentamicin/cefotaxime",
      "Supportive care"
    ],
    "country": "Kenya"
  },
  {
    "id": 95,
    "code": "KE-DIS-095",
    "slug": "severe_acute_malnutrition_sam",
    "name": "Severe Acute Malnutrition (SAM)",
    "category": "Nutritional & Paediatric",
    "burden_or_status": "High in Vulnerable Areas",
    "transmission_or_etiology": "Inadequate intake, recurrent infections, food insecurity",
    "common_symptoms": [
      "Severe wasting (low MUAC/WHZ)",
      "Bilateral pitting edema (kwashiorkor)",
      "Anorexia"
    ],
    "management_and_prevention": [
      "Ready-to-use therapeutic food (RUTF) or inpatient F-75/F-100",
      "Medical treatment of infections",
      "Follow-up"
    ],
    "country": "Kenya"
  },
  {
    "id": 96,
    "code": "KE-DIS-096",
    "slug": "moderate_acute_malnutrition_mam",
    "name": "Moderate Acute Malnutrition (MAM)",
    "category": "Nutritional & Paediatric",
    "burden_or_status": "Moderate in Vulnerable Areas",
    "transmission_or_etiology": "Insufficient dietary energy/protein/micronutrients",
    "common_symptoms": [
      "Moderate wasting (MUAC 11.5-12.5 cm)",
      "Growth faltering"
    ],
    "management_and_prevention": [
      "Supplementary feeding",
      "Nutrition counseling",
      "Infection prevention"
    ],
    "country": "Kenya"
  },
  {
    "id": 97,
    "code": "KE-DIS-097",
    "slug": "rickets_vitamin_d_calcium_deficiency",
    "name": "Rickets (Vitamin D / Calcium Deficiency)",
    "category": "Nutritional & Paediatric",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Insufficient vitamin D/calcium intake or sunlight exposure",
    "common_symptoms": [
      "Bowed legs",
      "Rachitic rosary",
      "Delayed motor milestones",
      "Bone pain"
    ],
    "management_and_prevention": [
      "Vitamin D and calcium supplementation",
      "Safe sunlight exposure & dietary enrichment"
    ],
    "country": "Kenya"
  },
  {
    "id": 98,
    "code": "KE-DIS-098",
    "slug": "tinea_capitis_scalp_ringworm",
    "name": "Tinea Capitis (Scalp Ringworm)",
    "category": "Dermatological",
    "burden_or_status": "Very Common in Children",
    "transmission_or_etiology": "Dermatophyte fungi (Trichophyton, Microsporum)",
    "common_symptoms": [
      "Scaly patches on scalp",
      "Hair loss/broken hairs",
      "Itching"
    ],
    "management_and_prevention": [
      "Oral antifungal therapy (griseofulvin/terbinafine)",
      "Avoid sharing combs/hats"
    ],
    "country": "Kenya"
  },
  {
    "id": 99,
    "code": "KE-DIS-099",
    "slug": "tinea_corporis_pedis",
    "name": "Tinea Corporis & Pedis",
    "category": "Dermatological",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Dermatophyte fungi",
    "common_symptoms": [
      "Annular scaly plaques (body)",
      "Maceration/scaling between toes (foot)"
    ],
    "management_and_prevention": [
      "Topical antifungals (clotrimazole, miconazole, terbinafine)",
      "Keep skin dry & clean"
    ],
    "country": "Kenya"
  },
  {
    "id": 100,
    "code": "KE-DIS-100",
    "slug": "scabies",
    "name": "Scabies",
    "category": "Dermatological",
    "burden_or_status": "Common / Outbreak-Prone",
    "transmission_or_etiology": "Sarcoptes scabiei mite (close contact)",
    "common_symptoms": [
      "Intense itching (worse at night)",
      "Burrows/papules on hands, wrists, waist, genitals"
    ],
    "management_and_prevention": [
      "Permethrin 5% cream or oral ivermectin",
      "Treat all close household contacts simultaneously",
      "Wash bedding/clothes"
    ],
    "country": "Kenya"
  },
  {
    "id": 101,
    "code": "KE-DIS-101",
    "slug": "impetigo",
    "name": "Impetigo",
    "category": "Dermatological",
    "burden_or_status": "Very Common in Children",
    "transmission_or_etiology": "Staphylococcus aureus and/or Streptococcus pyogenes",
    "common_symptoms": [
      "Honey-colored crusted lesions or bullae",
      "Itching",
      "Usually around nose/mouth"
    ],
    "management_and_prevention": [
      "Topical mupirocin/fusidic acid or oral antibiotics for extensive cases",
      "Hygiene"
    ],
    "country": "Kenya"
  },
  {
    "id": 102,
    "code": "KE-DIS-102",
    "slug": "atopic_dermatitis_eczema",
    "name": "Atopic Dermatitis (Eczema)",
    "category": "Dermatological",
    "burden_or_status": "Common Chronic",
    "transmission_or_etiology": "Skin barrier dysfunction, atopy, environmental triggers",
    "common_symptoms": [
      "Pruritic dry erythematous plaques",
      "Flexural involvement",
      "Lichenification"
    ],
    "management_and_prevention": [
      "Regular emollients",
      "Topical corticosteroids during flares",
      "Trigger avoidance"
    ],
    "country": "Kenya"
  },
  {
    "id": 103,
    "code": "KE-DIS-103",
    "slug": "contact_dermatitis",
    "name": "Contact Dermatitis",
    "category": "Dermatological",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Irritants (soaps, chemicals) or allergens (metals, cosmetics, plants)",
    "common_symptoms": [
      "Itchy rash",
      "Erythema",
      "Vesicles or scaling at contact site"
    ],
    "management_and_prevention": [
      "Identify and avoid trigger",
      "Topical corticosteroids & emollients"
    ],
    "country": "Kenya"
  },
  {
    "id": 104,
    "code": "KE-DIS-104",
    "slug": "urticaria_hives",
    "name": "Urticaria (Hives)",
    "category": "Dermatological",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Allergic or non-allergic mast cell degranulation, infections, drugs",
    "common_symptoms": [
      "Transient raised itchy wheals",
      "Angioedema in some cases"
    ],
    "management_and_prevention": [
      "Second-generation antihistamines",
      "Avoid known triggers",
      "Epinephrine if anaphylaxis"
    ],
    "country": "Kenya"
  },
  {
    "id": 105,
    "code": "KE-DIS-105",
    "slug": "acne_vulgaris",
    "name": "Acne Vulgaris",
    "category": "Dermatological",
    "burden_or_status": "Very Common in Adolescents/Young Adults",
    "transmission_or_etiology": "Sebaceous hyperplasia, Cutibacterium acnes, follicular hyperkeratinization, hormones",
    "common_symptoms": [
      "Comedones",
      "Papules",
      "Pustules",
      "Nodules on face/back/chest"
    ],
    "management_and_prevention": [
      "Gentle skin care",
      "Topical retinoids, benzoyl peroxide, or antibiotics as indicated"
    ],
    "country": "Kenya"
  },
  {
    "id": 106,
    "code": "KE-DIS-106",
    "slug": "psoriasis",
    "name": "Psoriasis",
    "category": "Dermatological",
    "burden_or_status": "Moderate Chronic",
    "transmission_or_etiology": "Immune-mediated keratinocyte hyperproliferation, genetics",
    "common_symptoms": [
      "Well-demarcated erythematous plaques with silvery scale",
      "Elbows, knees, scalp, nails"
    ],
    "management_and_prevention": [
      "Topical corticosteroids/vitamin D analogs",
      "Phototherapy or systemic/biologic therapy in moderate-severe"
    ],
    "country": "Kenya"
  },
  {
    "id": 107,
    "code": "KE-DIS-107",
    "slug": "cellulitis",
    "name": "Cellulitis",
    "category": "Dermatological & Soft Tissue",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Bacterial skin entry via wounds/fissures/bites",
    "common_symptoms": [
      "Expanding erythema",
      "Warmth",
      "Swelling",
      "Tenderness",
      "Possible fever"
    ],
    "management_and_prevention": [
      "Antibiotics targeting streptococci/staphylococci",
      "Limb elevation & wound care"
    ],
    "country": "Kenya"
  },
  {
    "id": 108,
    "code": "KE-DIS-108",
    "slug": "major_depressive_disorder",
    "name": "Major Depressive Disorder",
    "category": "Mental & Behavioural Health",
    "burden_or_status": "High & Underdiagnosed",
    "transmission_or_etiology": "Biopsychosocial factors, stress, trauma, medical illness",
    "common_symptoms": [
      "Persistent low mood",
      "Anhedonia",
      "Fatigue",
      "Sleep/appetite changes",
      "Poor concentration"
    ],
    "management_and_prevention": [
      "Psychotherapy (CBT/IPT)",
      "Antidepressants (SSRIs)",
      "Social & community support"
    ],
    "country": "Kenya"
  },
  {
    "id": 109,
    "code": "KE-DIS-109",
    "slug": "generalized_anxiety_disorder",
    "name": "Generalized Anxiety Disorder",
    "category": "Mental & Behavioural Health",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Chronic stress, economic/social pressures, neurobiology",
    "common_symptoms": [
      "Excessive worry",
      "Restlessness",
      "Muscle tension",
      "Irritability",
      "Sleep disturbance"
    ],
    "management_and_prevention": [
      "Cognitive behavioral therapy",
      "SSRIs/SNRIs",
      "Relaxation & stress management"
    ],
    "country": "Kenya"
  },
  {
    "id": 110,
    "code": "KE-DIS-110",
    "slug": "post_traumatic_stress_disorder_ptsd",
    "name": "Post-Traumatic Stress Disorder (PTSD)",
    "category": "Mental & Behavioural Health",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Exposure to trauma, violence, accidents, disasters",
    "common_symptoms": [
      "Intrusive memories/flashbacks",
      "Avoidance",
      "Hypervigilance",
      "Mood/sleep disturbances"
    ],
    "management_and_prevention": [
      "Trauma-focused psychotherapy",
      "SSRIs",
      "Supportive care"
    ],
    "country": "Kenya"
  },
  {
    "id": 111,
    "code": "KE-DIS-111",
    "slug": "bipolar_affective_disorder",
    "name": "Bipolar Affective Disorder",
    "category": "Mental & Behavioural Health",
    "burden_or_status": "Moderate Chronic",
    "transmission_or_etiology": "Genetic and neurochemical vulnerability, stress",
    "common_symptoms": [
      "Episodes of mania/hypomania and major depression",
      "Decreased need for sleep",
      "Impulsivity"
    ],
    "management_and_prevention": [
      "Mood stabilizers (lithium, valproate) and/or atypical antipsychotics",
      "Psychoeducation & relapse prevention"
    ],
    "country": "Kenya"
  },
  {
    "id": 112,
    "code": "KE-DIS-112",
    "slug": "schizophrenia",
    "name": "Schizophrenia",
    "category": "Mental & Behavioural Health",
    "burden_or_status": "Moderate Chronic",
    "transmission_or_etiology": "Neurodevelopmental and neurochemical factors, stressors",
    "common_symptoms": [
      "Hallucinations",
      "Delusions",
      "Disorganized speech/behavior",
      "Negative symptoms"
    ],
    "management_and_prevention": [
      "Antipsychotic medication",
      "Psychosocial rehabilitation & family support"
    ],
    "country": "Kenya"
  },
  {
    "id": 113,
    "code": "KE-DIS-113",
    "slug": "alcohol_use_disorder",
    "name": "Alcohol Use Disorder",
    "category": "Mental & Behavioural Health",
    "burden_or_status": "Moderate-High",
    "transmission_or_etiology": "Environmental availability, stress, genetics, co-occurring mental health",
    "common_symptoms": [
      "Craving",
      "Loss of control",
      "Tolerance/withdrawal",
      "Functional impairment"
    ],
    "management_and_prevention": [
      "Brief intervention/counseling",
      "Detoxification with withdrawal management",
      "Relapse prevention support"
    ],
    "country": "Kenya"
  },
  {
    "id": 114,
    "code": "KE-DIS-114",
    "slug": "substance_use_disorder_cannabis_stimulants_opioids",
    "name": "Substance Use Disorder (Cannabis / Stimulants / Opioids)",
    "category": "Mental & Behavioural Health",
    "burden_or_status": "Moderate-High in Youth",
    "transmission_or_etiology": "Peer/social factors, trauma, unemployment, mental distress",
    "common_symptoms": [
      "Compulsive use",
      "Withdrawal symptoms",
      "Social/occupational decline"
    ],
    "management_and_prevention": [
      "Medical detoxification & pharmacotherapy where applicable",
      "Counseling & rehabilitation"
    ],
    "country": "Kenya"
  },
  {
    "id": 115,
    "code": "KE-DIS-115",
    "slug": "bacterial_conjunctivitis",
    "name": "Bacterial Conjunctivitis",
    "category": "Ophthalmological",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Adenovirus or bacteria (Staphylococcus, Streptococcus, Haemophilus)",
    "common_symptoms": [
      "Red eye(s)",
      "Mucopurulent discharge",
      "Grittiness",
      "Lids stuck in morning"
    ],
    "management_and_prevention": [
      "Topical antibiotic drops/ointment",
      "Hand hygiene & avoid sharing towels"
    ],
    "country": "Kenya"
  },
  {
    "id": 116,
    "code": "KE-DIS-116",
    "slug": "allergic_conjunctivitis",
    "name": "Allergic Conjunctivitis",
    "category": "Ophthalmological",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Pollen, dust mites, animal dander, environmental allergens",
    "common_symptoms": [
      "Itchy eyes (both eyes)",
      "Watery/stringy discharge",
      "Redness",
      "Sneezing/rhinitis"
    ],
    "management_and_prevention": [
      "Antihistamine/mast cell stabilizer eye drops",
      "Allergen avoidance & cold compresses"
    ],
    "country": "Kenya"
  },
  {
    "id": 117,
    "code": "KE-DIS-117",
    "slug": "cataract",
    "name": "Cataract",
    "category": "Ophthalmological",
    "burden_or_status": "Leading Cause of Reversible Blindness",
    "transmission_or_etiology": "Aging, UV exposure, diabetes, trauma, corticosteroids",
    "common_symptoms": [
      "Painless progressive blurred/cloudy vision",
      "Glare/halos",
      "Faded colors"
    ],
    "management_and_prevention": [
      "Cataract extraction with intraocular lens (IOL) implantation"
    ],
    "country": "Kenya"
  },
  {
    "id": 118,
    "code": "KE-DIS-118",
    "slug": "glaucoma",
    "name": "Glaucoma",
    "category": "Ophthalmological",
    "burden_or_status": "Leading Cause of Irreversible Blindness",
    "transmission_or_etiology": "Elevated intraocular pressure, optic neuropathy, genetics",
    "common_symptoms": [
      "Often asymptomatic early",
      "Peripheral vision loss",
      "Halos or acute eye pain/redness in angle-closure"
    ],
    "management_and_prevention": [
      "IOP-lowering eye drops, laser, or surgery",
      "Regular optic nerve & IOP screening"
    ],
    "country": "Kenya"
  },
  {
    "id": 119,
    "code": "KE-DIS-119",
    "slug": "refractive_error_myopia_hyperopia_astigmatism",
    "name": "Refractive Error (Myopia / Hyperopia / Astigmatism)",
    "category": "Ophthalmological",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Corneal/axial optical mismatch, genetics, screen/near work",
    "common_symptoms": [
      "Blurred distance or near vision",
      "Squinting",
      "Eyestrain",
      "Headaches"
    ],
    "management_and_prevention": [
      "Corrective spectacles or contact lenses",
      "Vision screening"
    ],
    "country": "Kenya"
  },
  {
    "id": 120,
    "code": "KE-DIS-120",
    "slug": "otitis_media_acute_chronic_suppurative",
    "name": "Otitis Media (Acute / Chronic Suppurative)",
    "category": "ENT & Audiological",
    "burden_or_status": "Very Common in Children",
    "transmission_or_etiology": "Upper respiratory infections, Eustachian tube dysfunction",
    "common_symptoms": [
      "Ear pain (otalgia)",
      "Fever",
      "Ear discharge (otorrhea)",
      "Hearing reduction"
    ],
    "management_and_prevention": [
      "Analgesics",
      "Appropriate antibiotics for acute suppurative or CSOM ear care"
    ],
    "country": "Kenya"
  },
  {
    "id": 121,
    "code": "KE-DIS-121",
    "slug": "otitis_externa",
    "name": "Otitis Externa",
    "category": "ENT & Audiological",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Moisture/swimming, trauma from cotton buds, bacterial/fungal infection",
    "common_symptoms": [
      "Ear canal pain",
      "Tenderness on tragus/pinna movement",
      "Itching",
      "Discharge"
    ],
    "management_and_prevention": [
      "Ear canal cleaning",
      "Topical antibiotic/steroid ear drops",
      "Keep ear dry"
    ],
    "country": "Kenya"
  },
  {
    "id": 122,
    "code": "KE-DIS-122",
    "slug": "impacted_cerumen_earwax",
    "name": "Impacted Cerumen (Earwax)",
    "category": "ENT & Audiological",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Excess wax accumulation or pushing wax inward with objects",
    "common_symptoms": [
      "Muffled hearing",
      "Ear fullness",
      "Tinnitus",
      "Mild dizziness"
    ],
    "management_and_prevention": [
      "Cerumenolytic drops or gentle irrigation/suction by clinician",
      "Avoid inserting objects into ear"
    ],
    "country": "Kenya"
  },
  {
    "id": 123,
    "code": "KE-DIS-123",
    "slug": "allergic_rhinitis",
    "name": "Allergic Rhinitis",
    "category": "ENT & Audiological",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Inhaled allergens (dust, pollen, mold, animal dander)",
    "common_symptoms": [
      "Sneezing",
      "Clear rhinorrhea",
      "Nasal congestion",
      "Itchy nose/eyes/palate"
    ],
    "management_and_prevention": [
      "Allergen avoidance",
      "Intranasal corticosteroids",
      "Oral/intranasal antihistamines"
    ],
    "country": "Kenya"
  },
  {
    "id": 124,
    "code": "KE-DIS-124",
    "slug": "dental_caries_tooth_decay",
    "name": "Dental Caries (Tooth Decay)",
    "category": "Dental & Oral",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Acid-producing bacteria fermenting sugars, poor oral hygiene",
    "common_symptoms": [
      "Tooth sensitivity to hot/cold/sweet",
      "Toothache",
      "Visible cavities/dark spots"
    ],
    "management_and_prevention": [
      "Fluoride toothpaste & oral hygiene",
      "Dental fillings/restorations",
      "Limit sugary snacks"
    ],
    "country": "Kenya"
  },
  {
    "id": 125,
    "code": "KE-DIS-125",
    "slug": "gingivitis_periodontitis",
    "name": "Gingivitis & Periodontitis",
    "category": "Dental & Oral",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Dental plaque/calculus buildup, poor hygiene, smoking, diabetes",
    "common_symptoms": [
      "Red/swollen bleeding gums",
      "Halitosis",
      "Gum recession/loose teeth in periodontitis"
    ],
    "management_and_prevention": [
      "Professional scaling & root planing",
      "Brushing & interdental cleaning",
      "Smoking cessation"
    ],
    "country": "Kenya"
  },
  {
    "id": 126,
    "code": "KE-DIS-126",
    "slug": "superficial_burns_thermal_scald",
    "name": "Superficial Burns (Thermal / Scald)",
    "category": "Trauma & Poisoning",
    "burden_or_status": "Common in Home/Kitchen",
    "transmission_or_etiology": "Hot liquids (scalds), flames, hot surfaces, electricity",
    "common_symptoms": [
      "Pain",
      "Erythema or blistering",
      "Skin damage"
    ],
    "management_and_prevention": [
      "Cool running water (20 mins) for thermal burns",
      "Clean wound dressing & analgesia",
      "Referral for deep/large/facial/hand burns"
    ],
    "country": "Kenya"
  },
  {
    "id": 127,
    "code": "KE-DIS-127",
    "slug": "road_traffic_injury_fractures",
    "name": "Road Traffic Injury / Fractures",
    "category": "Trauma & Poisoning",
    "burden_or_status": "High Trauma Burden",
    "transmission_or_etiology": "Motor vehicle/motorcycle crashes, pedestrian collisions, falls",
    "common_symptoms": [
      "Pain",
      "Deformity",
      "Swelling",
      "Loss of function",
      "Open or closed wounds"
    ],
    "management_and_prevention": [
      "Immobilization/splinting",
      "Trauma resuscitation & analgesia",
      "Orthopedic/surgical care & road safety"
    ],
    "country": "Kenya"
  },
  {
    "id": 128,
    "code": "KE-DIS-128",
    "slug": "kerosene_paraffin_poisoning",
    "name": "Kerosene (Paraffin) Poisoning",
    "category": "Trauma & Poisoning",
    "burden_or_status": "Common Paediatric Emergency",
    "transmission_or_etiology": "Accidental ingestion of stored kerosene in beverage containers",
    "common_symptoms": [
      "Coughing/choking",
      "Vomiting",
      "Tachypnea",
      "Chemical pneumonitis",
      "Drowsiness"
    ],
    "management_and_prevention": [
      "Supportive oxygen & respiratory care",
      "Do NOT induce vomiting",
      "Safe labeled storage away from children"
    ],
    "country": "Kenya"
  },
  {
    "id": 129,
    "code": "KE-DIS-129",
    "slug": "organophosphate_poisoning",
    "name": "Organophosphate Poisoning",
    "category": "Trauma & Poisoning",
    "burden_or_status": "Acute Toxicology Emergency",
    "transmission_or_etiology": "Agricultural pesticide exposure or ingestion",
    "common_symptoms": [
      "Excessive salivation/lacrimation/sweating",
      "Miosis",
      "Bronchorrhea/wheezing",
      "Muscle fasciculations",
      "Confusion"
    ],
    "management_and_prevention": [
      "Atropine + pralidoxime (oxime)",
      "Airway/oxygen support & decontamination",
      "Safe pesticide handling"
    ],
    "country": "Kenya"
  },
  {
    "id": 130,
    "code": "KE-DIS-130",
    "slug": "osteoarthritis",
    "name": "Osteoarthritis",
    "category": "Musculoskeletal",
    "burden_or_status": "Common in Older Adults",
    "transmission_or_etiology": "Joint cartilage wear, aging, joint injury, obesity",
    "common_symptoms": [
      "Joint pain (worse with activity)",
      "Morning stiffness (<30 mins)",
      "Crepitus",
      "Reduced mobility"
    ],
    "management_and_prevention": [
      "Exercise/physiotherapy & weight management",
      "Analgesics/topical NSAIDs",
      "Joint replacement in severe cases"
    ],
    "country": "Kenya"
  },
  {
    "id": 131,
    "code": "KE-DIS-131",
    "slug": "low_back_pain_mechanical",
    "name": "Low Back Pain (Mechanical)",
    "category": "Musculoskeletal",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Muscle/ligament strain, poor posture, lifting mechanics, disc issues",
    "common_symptoms": [
      "Aching or sharp lower back pain",
      "Muscle spasm",
      "Stiffness without red-flag neurological loss"
    ],
    "management_and_prevention": [
      "Stay active & gentle mobilization",
      "Heat/cold & short-term analgesics",
      "Ergonomics & core strengthening"
    ],
    "country": "Kenya"
  },
  {
    "id": 132,
    "code": "KE-DIS-132",
    "slug": "cervical_cancer",
    "name": "Cervical Cancer",
    "category": "Oncology",
    "burden_or_status": "Leading Cancer Mortality in Kenyan Women",
    "transmission_or_etiology": "Persistent high-risk Human Papillomavirus (HPV) infection",
    "common_symptoms": [
      "Abnormal vaginal bleeding",
      "Post-coital bleeding",
      "Foul-smelling discharge",
      "Pelvic pain"
    ],
    "management_and_prevention": [
      "HPV vaccination",
      "VIA/Pap/HPV screening & precancer treatment",
      "Oncology care (surgery, radiation, chemo)"
    ],
    "country": "Kenya"
  },
  {
    "id": 133,
    "code": "KE-DIS-133",
    "slug": "breast_cancer",
    "name": "Breast Cancer",
    "category": "Oncology",
    "burden_or_status": "Leading Cancer in Kenya",
    "transmission_or_etiology": "Genetic, hormonal, age, lifestyle factors",
    "common_symptoms": [
      "Painless breast lump",
      "Nipple retraction or discharge",
      "Skin dimpling/peau d'orange",
      "Axillary mass"
    ],
    "management_and_prevention": [
      "Breast awareness & clinical/mammography screening",
      "Biopsy, surgery, chemotherapy, endocrine/targeted/radiation therapy"
    ],
    "country": "Kenya"
  },
  {
    "id": 134,
    "code": "KE-DIS-134",
    "slug": "prostate_cancer",
    "name": "Prostate Cancer",
    "category": "Oncology",
    "burden_or_status": "Common Male Cancer",
    "transmission_or_etiology": "Age, family history, ethnicity/genetics",
    "common_symptoms": [
      "Often early asymptomatic",
      "Urinary frequency/hesitancy/nocturia",
      "Hematuria or bone pain in advanced stage"
    ],
    "management_and_prevention": [
      "PSA & DRE screening discussion",
      "Biopsy & staging",
      "Active surveillance, surgery, radiation, or hormone therapy"
    ],
    "country": "Kenya"
  },
  {
    "id": 135,
    "code": "KE-DIS-135",
    "slug": "oesophageal_cancer",
    "name": "Oesophageal Cancer",
    "category": "Oncology",
    "burden_or_status": "High Incidence in Parts of Kenya",
    "transmission_or_etiology": "Hot beverages, tobacco, alcohol, diet/environmental factors",
    "common_symptoms": [
      "Progressive dysphagia (solids then liquids)",
      "Odynophagia",
      "Weight loss",
      "Regurgitation"
    ],
    "management_and_prevention": [
      "Endoscopy & biopsy",
      "Nutritional support",
      "Multimodal oncology care & palliative support"
    ],
    "country": "Kenya"
  },
  {
    "id": 136,
    "code": "KE-DIS-136",
    "slug": "colorectal_cancer",
    "name": "Colorectal Cancer",
    "category": "Oncology",
    "burden_or_status": "Rising Cancer",
    "transmission_or_etiology": "Age, diet high in processed meat/low in fiber, polyps, genetics",
    "common_symptoms": [
      "Change in bowel habits",
      "Hematochezia/melena",
      "Abdominal pain",
      "Iron deficiency anemia",
      "Weight loss"
    ],
    "management_and_prevention": [
      "Screening (FIT/colonoscopy)",
      "Surgical resection, chemotherapy, radiotherapy"
    ],
    "country": "Kenya"
  },
  {
    "id": 137,
    "code": "KE-DIS-137",
    "slug": "pertussis_whooping_cough",
    "name": "Pertussis (Whooping Cough)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Vaccine-Preventable",
    "transmission_or_etiology": "Bordetella pertussis respiratory droplets",
    "common_symptoms": [
      "Paroxysmal coughing fits",
      "Inspiratory whoop",
      "Post-tussive vomiting"
    ],
    "management_and_prevention": [
      "Macrolide antibiotics",
      "DPT/Pentavalent vaccination",
      "Supportive care"
    ],
    "country": "Kenya"
  },
  {
    "id": 138,
    "code": "KE-DIS-138",
    "slug": "tetanus_adult_maternal",
    "name": "Tetanus (Adult / Maternal)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Vaccine-Preventable / High Fatality",
    "transmission_or_etiology": "Clostridium tetani spores via wounds/unsafe delivery",
    "common_symptoms": [
      "Trismus (lockjaw)",
      "Muscle spasms/opisthotonos",
      "Dysphagia"
    ],
    "management_and_prevention": [
      "Tetanus immune globulin (TIG) & tetanus toxoid",
      "Wound care",
      "Intensive supportive care"
    ],
    "country": "Kenya"
  },
  {
    "id": 139,
    "code": "KE-DIS-139",
    "slug": "diphtheria",
    "name": "Diphtheria",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Vaccine-Preventable / Epidemic Prone",
    "transmission_or_etiology": "Corynebacterium diphtheriae respiratory/cutaneous contact",
    "common_symptoms": [
      "Sore throat",
      "Low-grade fever",
      "Grayish pharyngeal pseudomembrane",
      "Neck swelling"
    ],
    "management_and_prevention": [
      "Diphtheria antitoxin + antibiotics (penicillin/erythromycin)",
      "DPT vaccination"
    ],
    "country": "Kenya"
  },
  {
    "id": 140,
    "code": "KE-DIS-140",
    "slug": "poliomyelitis_acute_flaccid_paralysis",
    "name": "Poliomyelitis (Acute Flaccid Paralysis)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Surveillance / Eradication Target",
    "transmission_or_etiology": "Poliovirus fecal-oral transmission",
    "common_symptoms": [
      "Sudden onset asymmetric flaccid paralysis",
      "Fever",
      "Myalgia",
      "Neck/back stiffness"
    ],
    "management_and_prevention": [
      "OPV/IPV immunization",
      "IDSR immediate reporting & physiotherapy"
    ],
    "country": "Kenya"
  },
  {
    "id": 141,
    "code": "KE-DIS-141",
    "slug": "rubella_german_measles",
    "name": "Rubella (German Measles)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Vaccine-Preventable",
    "transmission_or_etiology": "Rubella virus respiratory droplets",
    "common_symptoms": [
      "Mild fever",
      "Maculopapular rash",
      "Post-auricular/suboccipital lymphadenopathy",
      "Arthralgia"
    ],
    "management_and_prevention": [
      "MMR vaccination",
      "Supportive care",
      "Prevention of congenital rubella syndrome"
    ],
    "country": "Kenya"
  },
  {
    "id": 142,
    "code": "KE-DIS-142",
    "slug": "mumps",
    "name": "Mumps",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Vaccine-Preventable / Outbreak-Prone",
    "transmission_or_etiology": "Mumps virus respiratory droplets/saliva",
    "common_symptoms": [
      "Painful parotid gland swelling (unilateral or bilateral)",
      "Fever",
      "Headache",
      "Myalgia"
    ],
    "management_and_prevention": [
      "MMR vaccination",
      "Analgesics & hydration",
      "Supportive care"
    ],
    "country": "Kenya"
  },
  {
    "id": 143,
    "code": "KE-DIS-143",
    "slug": "varicella_chickenpox",
    "name": "Varicella (Chickenpox)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Common Contagious",
    "transmission_or_etiology": "Varicella-zoster virus airborne/vesicular contact",
    "common_symptoms": [
      "Pruritic vesicular rash in crops",
      "Fever",
      "Malaise"
    ],
    "management_and_prevention": [
      "Symptomatic relief/calamine/antihistamines",
      "Avoid aspirin in children",
      "Antivirals in high-risk/severe cases"
    ],
    "country": "Kenya"
  },
  {
    "id": 144,
    "code": "KE-DIS-144",
    "slug": "herpes_zoster_shingles",
    "name": "Herpes Zoster (Shingles)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Common in Immunocompromised/Older",
    "transmission_or_etiology": "Reactivation of latent varicella-zoster virus",
    "common_symptoms": [
      "Painful dermatomal vesicular rash",
      "Burning/tingling pain",
      "Post-herpetic neuralgia"
    ],
    "management_and_prevention": [
      "Antivirals (acyclovir/valacyclovir)",
      "Pain management",
      "Herpes zoster vaccination where available"
    ],
    "country": "Kenya"
  },
  {
    "id": 145,
    "code": "KE-DIS-145",
    "slug": "cryptococcal_meningitis",
    "name": "Cryptococcal Meningitis",
    "category": "Infectious & Parasitic",
    "burden_or_status": "HIV Opportunistic Infection",
    "transmission_or_etiology": "Cryptococcus neoformans/gattii inhalation",
    "common_symptoms": [
      "Subacute headache",
      "Fever",
      "Neck stiffness",
      "Visual changes",
      "Altered mental status"
    ],
    "management_and_prevention": [
      "Amphotericin B + flucytosine/fluconazole induction & consolidation",
      "CSF pressure management",
      "ART timing"
    ],
    "country": "Kenya"
  },
  {
    "id": 146,
    "code": "KE-DIS-146",
    "slug": "pneumocystis_pneumonia_pcp",
    "name": "Pneumocystis Pneumonia (PCP)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "HIV Opportunistic Infection",
    "transmission_or_etiology": "Pneumocystis jirovecii airborne/opportunistic",
    "common_symptoms": [
      "Subacute dry cough",
      "Progressive dyspnea",
      "Fever",
      "Hypoxia"
    ],
    "management_and_prevention": [
      "Trimethoprim-sulfamethoxazole (TMP-SMX)",
      "Adjunctive corticosteroids in moderate-severe",
      "TMP-SMX prophylaxis"
    ],
    "country": "Kenya"
  },
  {
    "id": 147,
    "code": "KE-DIS-147",
    "slug": "toxoplasmosis_cns_ocular",
    "name": "Toxoplasmosis (CNS / Ocular)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Opportunistic / Zoonotic",
    "transmission_or_etiology": "Toxoplasma gondii (undercooked meat, cat feces, congenital)",
    "common_symptoms": [
      "Headache/focal deficits/seizures (CNS)",
      "Blurred vision/floaters (ocular)"
    ],
    "management_and_prevention": [
      "Pyrimethamine + sulfadiazine or TMP-SMX",
      "Food hygiene & ART adherence"
    ],
    "country": "Kenya"
  },
  {
    "id": 148,
    "code": "KE-DIS-148",
    "slug": "candidiasis_oral_oesophageal",
    "name": "Candidiasis (Oral / Oesophageal)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Common / Opportunistic",
    "transmission_or_etiology": "Candida species overgrowth",
    "common_symptoms": [
      "White plaques on tongue/buccal mucosa",
      "Odynophagia/dysphagia (oesophageal)"
    ],
    "management_and_prevention": [
      "Nystatin suspension or clotrimazole troches",
      "Fluconazole for moderate/oesophageal"
    ],
    "country": "Kenya"
  },
  {
    "id": 149,
    "code": "KE-DIS-149",
    "slug": "giardiasis",
    "name": "Giardiasis",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Common Waterborne",
    "transmission_or_etiology": "Giardia lamblia (contaminated water/food)",
    "common_symptoms": [
      "Watery or greasy foul-smelling diarrhea",
      "Bloating",
      "Flatulence",
      "Abdominal cramps"
    ],
    "management_and_prevention": [
      "Metronidazole or tinidazole",
      "Safe drinking water & hygiene"
    ],
    "country": "Kenya"
  },
  {
    "id": 150,
    "code": "KE-DIS-150",
    "slug": "ascariasis",
    "name": "Ascariasis",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Common Soil-Transmitted Helminth",
    "transmission_or_etiology": "Ingestion of Ascaris lumbricoides eggs in contaminated soil/food",
    "common_symptoms": [
      "Often asymptomatic",
      "Abdominal pain",
      "Nausea",
      "Worm passage"
    ],
    "management_and_prevention": [
      "Albendazole or mebendazole",
      "Sanitation & handwashing"
    ],
    "country": "Kenya"
  },
  {
    "id": 151,
    "code": "KE-DIS-151",
    "slug": "hookworm_infection",
    "name": "Hookworm Infection",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Common Soil-Transmitted Helminth",
    "transmission_or_etiology": "Skin penetration by larvae in contaminated soil",
    "common_symptoms": [
      "Ground itch",
      "Iron deficiency anemia",
      "Fatigue",
      "Abdominal discomfort"
    ],
    "management_and_prevention": [
      "Albendazole or mebendazole",
      "Iron therapy & footwear"
    ],
    "country": "Kenya"
  },
  {
    "id": 152,
    "code": "KE-DIS-152",
    "slug": "taeniasis_cysticercosis",
    "name": "Taeniasis / Cysticercosis",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Zoonotic / Foodborne",
    "transmission_or_etiology": "Undercooked beef/pork with Taenia cysts or egg ingestion",
    "common_symptoms": [
      "Proglottid passage",
      "Abdominal discomfort",
      "Seizures/neurological signs (neurocysticercosis)"
    ],
    "management_and_prevention": [
      "Praziquantel or niclosamide",
      "Meat inspection/thorough cooking & sanitation"
    ],
    "country": "Kenya"
  },
  {
    "id": 153,
    "code": "KE-DIS-153",
    "slug": "hydatid_disease_echinococcosis",
    "name": "Hydatid Disease (Echinococcosis)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Regional / Pastoral",
    "transmission_or_etiology": "Echinococcus eggs from dogs/livestock",
    "common_symptoms": [
      "Slow-growing liver or lung cysts",
      "Abdominal fullness/pain",
      "Cough/chest pain"
    ],
    "management_and_prevention": [
      "Albendazole",
      "PAIR or surgical cyst management",
      "Deworming dogs & hygiene"
    ],
    "country": "Kenya"
  },
  {
    "id": 154,
    "code": "KE-DIS-154",
    "slug": "q_fever",
    "name": "Q Fever",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Zoonotic",
    "transmission_or_etiology": "Coxiella burnetii aerosols/birth products of livestock",
    "common_symptoms": [
      "High fever",
      "Severe headache",
      "Myalgia",
      "Atypical pneumonia or hepatitis"
    ],
    "management_and_prevention": [
      "Doxycycline",
      "Safe handling of livestock birthing materials"
    ],
    "country": "Kenya"
  },
  {
    "id": 155,
    "code": "KE-DIS-155",
    "slug": "leptospirosis",
    "name": "Leptospirosis",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Zoonotic / Flood-Associated",
    "transmission_or_etiology": "Leptospira via water/soil contaminated by animal urine",
    "common_symptoms": [
      "Sudden fever",
      "Myalgia (especially calves)",
      "Conjunctival suffusion",
      "Jaundice/renal signs"
    ],
    "management_and_prevention": [
      "Doxycycline or penicillin/ceftriaxone",
      "Rodent control & protective gear in floods"
    ],
    "country": "Kenya"
  },
  {
    "id": 156,
    "code": "KE-DIS-156",
    "slug": "relapsing_fever_tick_borne_louse_borne",
    "name": "Relapsing Fever (Tick-Borne / Louse-Borne)",
    "category": "Infectious & Parasitic",
    "burden_or_status": "Regional / Outbreak-Prone",
    "transmission_or_etiology": "Borrelia species via soft ticks or body lice",
    "common_symptoms": [
      "Relapsing high fevers",
      "Headache",
      "Myalgia",
      "Rigors"
    ],
    "management_and_prevention": [
      "Doxycycline or penicillin/erythromycin",
      "Vector/delousing control"
    ],
    "country": "Kenya"
  },
  {
    "id": 157,
    "code": "KE-DIS-157",
    "slug": "croup_laryngotracheobronchitis",
    "name": "Croup (Laryngotracheobronchitis)",
    "category": "Respiratory",
    "burden_or_status": "Common in Young Children",
    "transmission_or_etiology": "Parainfluenza and other respiratory viruses",
    "common_symptoms": [
      "Barking cough",
      "Stridor (especially when agitated)",
      "Hoarseness"
    ],
    "management_and_prevention": [
      "Single-dose oral/IM dexamethasone",
      "Nebulized epinephrine if moderate-severe stridor",
      "Calm care"
    ],
    "country": "Kenya"
  },
  {
    "id": 158,
    "code": "KE-DIS-158",
    "slug": "pneumothorax",
    "name": "Pneumothorax",
    "category": "Respiratory",
    "burden_or_status": "Acute Thoracic",
    "transmission_or_etiology": "Trauma, spontaneous bleb rupture, TB/lung disease, barotrauma",
    "common_symptoms": [
      "Sudden pleuritic chest pain",
      "Acute dyspnea",
      "Decreased breath sounds"
    ],
    "management_and_prevention": [
      "Oxygen therapy",
      "Needle decompression (if tension) & chest tube thoracostomy"
    ],
    "country": "Kenya"
  },
  {
    "id": 159,
    "code": "KE-DIS-159",
    "slug": "bronchiectasis",
    "name": "Bronchiectasis",
    "category": "Respiratory",
    "burden_or_status": "Chronic Suppurative Lung Disease",
    "transmission_or_etiology": "Post-infectious (TB, severe pneumonia), airway obstruction, immunodeficiency",
    "common_symptoms": [
      "Chronic daily purulent sputum production",
      "Cough",
      "Recurrent chest infections",
      "Clubbing"
    ],
    "management_and_prevention": [
      "Airway clearance/physiotherapy",
      "Targeted antibiotics for exacerbations",
      "Vaccinations"
    ],
    "country": "Kenya"
  },
  {
    "id": 160,
    "code": "KE-DIS-160",
    "slug": "atrial_fibrillation",
    "name": "Atrial Fibrillation",
    "category": "Cardiovascular",
    "burden_or_status": "Moderate Arrhythmia",
    "transmission_or_etiology": "Hypertension, valvular/rheumatic heart disease, hyperthyroidism, IHD",
    "common_symptoms": [
      "Palpitations",
      "Irregular pulse",
      "Dyspnea",
      "Fatigue",
      "Stroke risk"
    ],
    "management_and_prevention": [
      "Rate or rhythm control",
      "Stroke risk assessment & anticoagulation",
      "Treat underlying cause"
    ],
    "country": "Kenya"
  },
  {
    "id": 161,
    "code": "KE-DIS-161",
    "slug": "pericarditis_acute",
    "name": "Pericarditis (Acute)",
    "category": "Cardiovascular",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Viral infections, TB, autoimmune disease, uremia",
    "common_symptoms": [
      "Sharp pleuritic chest pain relieved sitting forward",
      "Pericardial friction rub",
      "Fever"
    ],
    "management_and_prevention": [
      "NSAIDs + colchicine",
      "Treat underlying etiology (e.g., TB pericarditis)"
    ],
    "country": "Kenya"
  },
  {
    "id": 162,
    "code": "KE-DIS-162",
    "slug": "infective_endocarditis",
    "name": "Infective Endocarditis",
    "category": "Cardiovascular",
    "burden_or_status": "Serious Cardiac Infection",
    "transmission_or_etiology": "Bacterial/fungal infection of endocardium/heart valves",
    "common_symptoms": [
      "Persistent fever",
      "New/changing heart murmur",
      "Fatigue",
      "Embolic phenomena"
    ],
    "management_and_prevention": [
      "Prolonged targeted IV antibiotics",
      "Blood cultures & echocardiography",
      "Surgical valve intervention if indicated"
    ],
    "country": "Kenya"
  },
  {
    "id": 163,
    "code": "KE-DIS-163",
    "slug": "subarachnoid_haemorrhage",
    "name": "Subarachnoid Haemorrhage",
    "category": "Neurological",
    "burden_or_status": "Neurosurgical Emergency",
    "transmission_or_etiology": "Ruptured intracranial aneurysm, vascular malformation, trauma",
    "common_symptoms": [
      "Sudden 'thunderclap' headache",
      "Neck stiffness",
      "Vomiting",
      "Loss of consciousness"
    ],
    "management_and_prevention": [
      "Emergency neurosurgical/endovascular care",
      "Nimodipine & ICU management"
    ],
    "country": "Kenya"
  },
  {
    "id": 164,
    "code": "KE-DIS-164",
    "slug": "bell_s_palsy",
    "name": "Bell's Palsy",
    "category": "Neurological",
    "burden_or_status": "Acute Cranial Neuropathy",
    "transmission_or_etiology": "Idiopathic/viral inflammation of facial nerve (CN VII)",
    "common_symptoms": [
      "Sudden unilateral facial weakness/drooping",
      "Inability to close eye",
      "Drooling"
    ],
    "management_and_prevention": [
      "Short course of oral corticosteroids",
      "Eye lubrication/protection (artificial tears, patch at night)"
    ],
    "country": "Kenya"
  },
  {
    "id": 165,
    "code": "KE-DIS-165",
    "slug": "sciatica_lumbar_radiculopathy",
    "name": "Sciatica / Lumbar Radiculopathy",
    "category": "Neurological & Musculoskeletal",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Herniated lumbar disc or nerve root compression/inflammation",
    "common_symptoms": [
      "Lower back pain radiating down leg/buttock",
      "Paresthesia/numbness",
      "Weakness"
    ],
    "management_and_prevention": [
      "Analgesics/neuropathic pain care",
      "Physiotherapy & stay active",
      "Urgent surgical review if cauda equina signs"
    ],
    "country": "Kenya"
  },
  {
    "id": 166,
    "code": "KE-DIS-166",
    "slug": "myasthenia_gravis",
    "name": "Myasthenia Gravis",
    "category": "Neurological",
    "burden_or_status": "Autoimmune Neuromuscular",
    "transmission_or_etiology": "Autoantibodies at neuromuscular junction",
    "common_symptoms": [
      "Fatigable muscle weakness",
      "Ptosis",
      "Diplopia",
      "Bulbar/limb fatigue worse later in day"
    ],
    "management_and_prevention": [
      "Pyridostigmine",
      "Immunosuppression/immunomodulation",
      "Avoid precipitating drugs"
    ],
    "country": "Kenya"
  },
  {
    "id": 167,
    "code": "KE-DIS-167",
    "slug": "hypoglycaemia",
    "name": "Hypoglycaemia",
    "category": "Endocrine & Metabolic",
    "burden_or_status": "Acute Metabolic Emergency",
    "transmission_or_etiology": "Excess insulin/sulfonylureas, missed meals, alcohol, severe illness",
    "common_symptoms": [
      "Sweating",
      "Tremor",
      "Palpitations",
      "Confusion",
      "Seizures/coma if severe"
    ],
    "management_and_prevention": [
      "Immediate oral glucose if conscious",
      "IV dextrose or IM glucagon if severe/unconscious",
      "Review medication/meal plan"
    ],
    "country": "Kenya"
  },
  {
    "id": 168,
    "code": "KE-DIS-168",
    "slug": "adrenal_insufficiency_addison_s_disease",
    "name": "Adrenal Insufficiency (Addison's Disease)",
    "category": "Endocrine & Metabolic",
    "burden_or_status": "Chronic / Adrenal Crisis Risk",
    "transmission_or_etiology": "Autoimmune adrenalitis, TB, corticosteroid withdrawal",
    "common_symptoms": [
      "Fatigue",
      "Weight loss",
      "Hyperpigmentation",
      "Hypotension",
      "Hyponatremia/hyperkalemia"
    ],
    "management_and_prevention": [
      "Hydrocortisone & fludrocortisone replacement",
      "Stress-dose steroids during illness",
      "Emergency hydrocortisone for crisis"
    ],
    "country": "Kenya"
  },
  {
    "id": 169,
    "code": "KE-DIS-169",
    "slug": "cushing_s_syndrome",
    "name": "Cushing's Syndrome",
    "category": "Endocrine & Metabolic",
    "burden_or_status": "Endocrine Disorder",
    "transmission_or_etiology": "Exogenous glucocorticoids or ACTH/adrenal excess",
    "common_symptoms": [
      "Weight gain (truncal/face)",
      "Proximal muscle weakness",
      "Hypertension",
      "Hyperglycemia",
      "Skin thinning/striae"
    ],
    "management_and_prevention": [
      "Taper exogenous steroids if applicable",
      "Endocrine evaluation & targeted treatment"
    ],
    "country": "Kenya"
  },
  {
    "id": 170,
    "code": "KE-DIS-170",
    "slug": "osteoporosis",
    "name": "Osteoporosis",
    "category": "Musculoskeletal",
    "burden_or_status": "Silent / Fragility Fracture Risk",
    "transmission_or_etiology": "Aging, postmenopausal estrogen loss, low calcium/vitamin D, steroids",
    "common_symptoms": [
      "Often asymptomatic until fragility fracture",
      "Height loss",
      "Kyphosis/back pain"
    ],
    "management_and_prevention": [
      "Calcium & vitamin D",
      "Weight-bearing exercise & fall prevention",
      "Bisphosphonates or bone-active therapy"
    ],
    "country": "Kenya"
  },
  {
    "id": 171,
    "code": "KE-DIS-171",
    "slug": "rheumatoid_arthritis",
    "name": "Rheumatoid Arthritis",
    "category": "Musculoskeletal",
    "burden_or_status": "Autoimmune Chronic",
    "transmission_or_etiology": "Autoimmune synovitis",
    "common_symptoms": [
      "Symmetric joint pain & swelling (hands/wrists/feet)",
      "Morning stiffness (>1 hr)",
      "Fatigue"
    ],
    "management_and_prevention": [
      "Disease-modifying antirheumatic drugs (DMARDs e.g. methotrexate)",
      "Short-term steroids/NSAIDs",
      "Joint preservation/physiotherapy"
    ],
    "country": "Kenya"
  },
  {
    "id": 172,
    "code": "KE-DIS-172",
    "slug": "acute_pancreatitis",
    "name": "Acute Pancreatitis",
    "category": "Gastrointestinal",
    "burden_or_status": "Acute GI Emergency",
    "transmission_or_etiology": "Gallstones, heavy alcohol use, hypertriglyceridemia, medications",
    "common_symptoms": [
      "Severe upper abdominal pain radiating to back",
      "Nausea/vomiting",
      "Abdominal tenderness"
    ],
    "management_and_prevention": [
      "IV fluid resuscitation",
      "Analgesia & early enteral nutrition as tolerated",
      "Treat gallstone/alcohol cause"
    ],
    "country": "Kenya"
  },
  {
    "id": 173,
    "code": "KE-DIS-173",
    "slug": "irritable_bowel_syndrome_ibs",
    "name": "Irritable Bowel Syndrome (IBS)",
    "category": "Gastrointestinal",
    "burden_or_status": "Common Functional GI",
    "transmission_or_etiology": "Gut-brain interaction, visceral hypersensitivity, post-infectious",
    "common_symptoms": [
      "Recurrent abdominal pain related to defecation",
      "Bloating",
      "Diarrhea, constipation, or mixed stools"
    ],
    "management_and_prevention": [
      "Dietary triggers management (FODMAPs/fiber)",
      "Antispasmodics, laxatives, or antidiarrheals",
      "Stress management"
    ],
    "country": "Kenya"
  },
  {
    "id": 174,
    "code": "KE-DIS-174",
    "slug": "celiac_disease_malabsorption",
    "name": "Celiac Disease / Malabsorption",
    "category": "Gastrointestinal",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Gluten sensitivity in celiac disease, tropical sprue, chronic infections",
    "common_symptoms": [
      "Chronic diarrhea",
      "Steatorrhea",
      "Weight loss",
      "Bloating",
      "Nutritional deficiencies"
    ],
    "management_and_prevention": [
      "Strict lifelong gluten-free diet (for celiac)",
      "Nutritional supplementation",
      "Investigate underlying malabsorption"
    ],
    "country": "Kenya"
  },
  {
    "id": 175,
    "code": "KE-DIS-175",
    "slug": "inguinal_umbilical_hernia",
    "name": "Inguinal / Umbilical Hernia",
    "category": "Gastrointestinal & Surgical",
    "burden_or_status": "Common Surgical",
    "transmission_or_etiology": "Abdominal wall weakness/defect, increased intra-abdominal pressure",
    "common_symptoms": [
      "Reducible groin or umbilical bulge",
      "Aching/discomfort worse standing or straining"
    ],
    "management_and_prevention": [
      "Elective surgical hernia repair",
      "Urgent surgery if irreducible/strangulated"
    ],
    "country": "Kenya"
  },
  {
    "id": 176,
    "code": "KE-DIS-176",
    "slug": "aplastic_anaemia",
    "name": "Aplastic Anaemia",
    "category": "Haematologic",
    "burden_or_status": "Rare / Serious",
    "transmission_or_etiology": "Bone marrow failure (idiopathic, drugs, toxins, viral)",
    "common_symptoms": [
      "Pancytopenia",
      "Fatigue/pallor",
      "Bleeding/bruising",
      "Recurrent infections"
    ],
    "management_and_prevention": [
      "Supportive transfusions & infection control",
      "Immunosuppressive therapy or hematopoietic stem cell transplant"
    ],
    "country": "Kenya"
  },
  {
    "id": 177,
    "code": "KE-DIS-177",
    "slug": "leukemia_acute_chronic",
    "name": "Leukemia (Acute / Chronic)",
    "category": "Haematologic & Oncology",
    "burden_or_status": "Serious Malignancy",
    "transmission_or_etiology": "Malignant transformation of hematopoietic precursors",
    "common_symptoms": [
      "Fatigue/anemia",
      "Fever/infections",
      "Bleeding/bruising",
      "Lymphadenopathy/organomegaly"
    ],
    "management_and_prevention": [
      "Hematology-oncology referral",
      "Chemotherapy/targeted therapy & supportive care"
    ],
    "country": "Kenya"
  },
  {
    "id": 178,
    "code": "KE-DIS-178",
    "slug": "lymphoma_hodgkin_non_hodgkin",
    "name": "Lymphoma (Hodgkin / Non-Hodgkin)",
    "category": "Haematologic & Oncology",
    "burden_or_status": "Serious Malignancy",
    "transmission_or_etiology": "Lymphoid malignancy",
    "common_symptoms": [
      "Painless lymphadenopathy",
      "Fever",
      "Night sweats",
      "Unexplained weight loss",
      "Pruritus"
    ],
    "management_and_prevention": [
      "Biopsy & staging",
      "Chemotherapy/immunotherapy/radiotherapy"
    ],
    "country": "Kenya"
  },
  {
    "id": 179,
    "code": "KE-DIS-179",
    "slug": "glomerulonephritis_acute",
    "name": "Glomerulonephritis (Acute)",
    "category": "Genito-Urinary & Renal",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Post-streptococcal or other infections, immune complexes",
    "common_symptoms": [
      "Hematuria (cola-colored urine)",
      "Periorbital/peripheral edema",
      "Hypertension",
      "Oliguria"
    ],
    "management_and_prevention": [
      "BP & fluid/edema control",
      "Treat underlying infection",
      "Renal monitoring"
    ],
    "country": "Kenya"
  },
  {
    "id": 180,
    "code": "KE-DIS-180",
    "slug": "nephrotic_syndrome",
    "name": "Nephrotic Syndrome",
    "category": "Genito-Urinary & Renal",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Minimal change disease, FSGS, membranous nephropathy, diabetes",
    "common_symptoms": [
      "Marked edema/anasarca",
      "Heavy proteinuria",
      "Hypoalbuminemia",
      "Hyperlipidemia"
    ],
    "management_and_prevention": [
      "Edema management (diuretics, salt restriction)",
      "Corticosteroids/immunosuppression per biopsy/etiology",
      "ACEi/ARB"
    ],
    "country": "Kenya"
  },
  {
    "id": 181,
    "code": "KE-DIS-181",
    "slug": "urolithiasis_urinary_tract_obstruction",
    "name": "Urolithiasis / Urinary Tract Obstruction",
    "category": "Genito-Urinary & Renal",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Stones, strictures, enlarged prostate, pelvic masses",
    "common_symptoms": [
      "Flank/suprapubic pain",
      "Difficulty or inability to void",
      "Hydronephrosis"
    ],
    "management_and_prevention": [
      "Relief of obstruction (catheterization/stent/surgery)",
      "Treat associated infection & stones"
    ],
    "country": "Kenya"
  },
  {
    "id": 182,
    "code": "KE-DIS-182",
    "slug": "ectopic_pregnancy",
    "name": "Ectopic Pregnancy",
    "category": "Maternal & Perinatal",
    "burden_or_status": "Obstetric Emergency",
    "transmission_or_etiology": "Implantation outside uterine cavity (commonly fallopian tube)",
    "common_symptoms": [
      "Lower abdominal/pelvic pain",
      "Vaginal bleeding",
      "Amenorrhea",
      "Dizziness/syncope if ruptured"
    ],
    "management_and_prevention": [
      "Urgent obstetric assessment",
      "Medical (methotrexate) or surgical management & resuscitation"
    ],
    "country": "Kenya"
  },
  {
    "id": 183,
    "code": "KE-DIS-183",
    "slug": "spontaneous_abortion_miscarriage",
    "name": "Spontaneous Abortion (Miscarriage)",
    "category": "Maternal & Perinatal",
    "burden_or_status": "Common Obstetric",
    "transmission_or_etiology": "Chromosomal abnormalities, uterine/endocrine/infection factors",
    "common_symptoms": [
      "Vaginal bleeding",
      "Lower abdominal cramping",
      "Passage of pregnancy tissue"
    ],
    "management_and_prevention": [
      "Expectant, medical, or surgical uterine evacuation as indicated",
      "Rh immunoglobulin if Rh-negative",
      "Counseling"
    ],
    "country": "Kenya"
  },
  {
    "id": 184,
    "code": "KE-DIS-184",
    "slug": "anaemia_in_pregnancy",
    "name": "Anaemia in Pregnancy",
    "category": "Maternal & Perinatal",
    "burden_or_status": "High Prevalence in Pregnancy",
    "transmission_or_etiology": "Increased iron/folate demand, hookworm, malaria, hemoglobinopathies",
    "common_symptoms": [
      "Fatigue",
      "Pallor",
      "Dizziness",
      "Shortness of breath"
    ],
    "management_and_prevention": [
      "Iron & folic acid supplementation",
      "Malaria prevention/IPTp & deworming in 2nd/3rd trimester"
    ],
    "country": "Kenya"
  },
  {
    "id": 185,
    "code": "KE-DIS-185",
    "slug": "mastitis_lactational",
    "name": "Mastitis (Lactational)",
    "category": "Maternal & Perinatal",
    "burden_or_status": "Common in Breastfeeding",
    "transmission_or_etiology": "Milk stasis and/or bacterial entry via cracked nipple",
    "common_symptoms": [
      "Painful swollen erythematous breast wedge",
      "Fever",
      "Flu-like myalgias"
    ],
    "management_and_prevention": [
      "Continue frequent breastfeeding/milk expression",
      "Warm/cool compresses & analgesia",
      "Antibiotics if bacterial/persistent"
    ],
    "country": "Kenya"
  },
  {
    "id": 186,
    "code": "KE-DIS-186",
    "slug": "vitiligo",
    "name": "Vitiligo",
    "category": "Dermatological",
    "burden_or_status": "Cosmetic / Autoimmune",
    "transmission_or_etiology": "Autoimmune loss of functional melanocytes",
    "common_symptoms": [
      "Well-demarcated depigmented macules/patches",
      "Perioral, acral, periorbital, flexural sites"
    ],
    "management_and_prevention": [
      "Sun protection",
      "Topical corticosteroids/calcineurin inhibitors or phototherapy",
      "Psychosocial support"
    ],
    "country": "Kenya"
  },
  {
    "id": 187,
    "code": "KE-DIS-187",
    "slug": "folliculitis_furuncles_boils",
    "name": "Folliculitis & Furuncles (Boils)",
    "category": "Dermatological",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Staphylococcus aureus infection of hair follicles",
    "common_symptoms": [
      "Tender follicular pustules or painful nodules",
      "Erythema"
    ],
    "management_and_prevention": [
      "Warm compresses",
      "Topical or oral antibiotics if deep/multiple/facial",
      "Hygiene"
    ],
    "country": "Kenya"
  },
  {
    "id": 188,
    "code": "KE-DIS-188",
    "slug": "alopecia_areata",
    "name": "Alopecia Areata",
    "category": "Dermatological",
    "burden_or_status": "Autoimmune",
    "transmission_or_etiology": "Autoimmune attack on hair follicles",
    "common_symptoms": [
      "Round/oval patches of sudden hair loss",
      "Exclamation-mark hairs",
      "Nail pitting"
    ],
    "management_and_prevention": [
      "Topical/intralesional corticosteroids",
      "Counseling & support"
    ],
    "country": "Kenya"
  },
  {
    "id": 189,
    "code": "KE-DIS-189",
    "slug": "adjustment_disorder",
    "name": "Adjustment Disorder",
    "category": "Mental & Behavioural Health",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Identifiable psychosocial stressor (bereavement, job loss, relocation, illness)",
    "common_symptoms": [
      "Emotional distress out of proportion to stressor",
      "Low mood/anxiety",
      "Impaired daily functioning"
    ],
    "management_and_prevention": [
      "Brief psychotherapy/counseling",
      "Stress coping & social support"
    ],
    "country": "Kenya"
  },
  {
    "id": 190,
    "code": "KE-DIS-190",
    "slug": "insomnia_disorder",
    "name": "Insomnia Disorder",
    "category": "Mental & Behavioural Health",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Stress, irregular sleep schedule, caffeine/screens, depression/anxiety",
    "common_symptoms": [
      "Difficulty falling or staying asleep",
      "Early awakening",
      "Daytime fatigue/impaired focus"
    ],
    "management_and_prevention": [
      "Cognitive behavioral therapy for insomnia (CBT-I)",
      "Sleep hygiene",
      "Address underlying causes"
    ],
    "country": "Kenya"
  },
  {
    "id": 191,
    "code": "KE-DIS-191",
    "slug": "peritonitis_acute",
    "name": "Peritonitis (Acute)",
    "category": "Gastrointestinal & Surgical",
    "burden_or_status": "Surgical Emergency",
    "transmission_or_etiology": "Perforated ulcer/bowel, appendicitis, PID, spontaneous bacterial peritonitis",
    "common_symptoms": [
      "Severe diffuse abdominal pain",
      "Rigidity/guarding",
      "Rebound tenderness",
      "Fever"
    ],
    "management_and_prevention": [
      "Emergency surgical evaluation",
      "IV fluids & broad-spectrum IV antibiotics"
    ],
    "country": "Kenya"
  },
  {
    "id": 192,
    "code": "KE-DIS-192",
    "slug": "malabsorption_syndrome",
    "name": "Malabsorption Syndrome",
    "category": "Gastrointestinal",
    "burden_or_status": "Moderate",
    "transmission_or_etiology": "Chronic pancreatitis, celiac/tropical sprue, short bowel, bile salt deficiency",
    "common_symptoms": [
      "Chronic diarrhea/steatorrhea",
      "Weight loss",
      "Nutritional deficiencies"
    ],
    "management_and_prevention": [
      "Treat underlying cause",
      "Micronutrient & fat-soluble vitamin supplementation"
    ],
    "country": "Kenya"
  },
  {
    "id": 193,
    "code": "KE-DIS-193",
    "slug": "subconjunctival_haemorrhage",
    "name": "Subconjunctival Haemorrhage",
    "category": "Ophthalmological",
    "burden_or_status": "Benign / Common",
    "transmission_or_etiology": "Small blood vessel rupture under conjunctiva (coughing, straining, trauma, HTN)",
    "common_symptoms": [
      "Bright red patch on white of eye",
      "Painless",
      "Normal vision"
    ],
    "management_and_prevention": [
      "Reassurance (resolves over 1-2 weeks)",
      "Check BP if recurrent/elevated"
    ],
    "country": "Kenya"
  },
  {
    "id": 194,
    "code": "KE-DIS-194",
    "slug": "stye_hordeolum_chalazion",
    "name": "Stye (Hordeolum) & Chalazion",
    "category": "Ophthalmological",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Acute gland infection (hordeolum) or chronic meibomian lipogranuloma (chalazion)",
    "common_symptoms": [
      "Localized eyelid lump/swelling",
      "Tenderness (hordeolum) or painless firm nodule (chalazion)"
    ],
    "management_and_prevention": [
      "Warm compresses & gentle lid massage",
      "Lid hygiene; incision/curettage if persistent chalazion"
    ],
    "country": "Kenya"
  },
  {
    "id": 195,
    "code": "KE-DIS-195",
    "slug": "tinnitus",
    "name": "Tinnitus",
    "category": "ENT & Audiological",
    "burden_or_status": "Common",
    "transmission_or_etiology": "Noise exposure, hearing loss, wax, ototoxic drugs, vascular/TMJ issues",
    "common_symptoms": [
      "Ringing, buzzing, or hissing sound in ear(s)"
    ],
    "management_and_prevention": [
      "Address underlying cause (wax, hearing aid, medication review)",
      "Sound therapy & stress management"
    ],
    "country": "Kenya"
  },
  {
    "id": 196,
    "code": "KE-DIS-196",
    "slug": "epistaxis_nosebleed",
    "name": "Epistaxis (Nosebleed)",
    "category": "ENT & Audiological",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Dry air, nose picking, trauma, hypertension, anticoagulants",
    "common_symptoms": [
      "Bleeding from nostril(s)"
    ],
    "management_and_prevention": [
      "Sit upright, lean slightly forward, pinch soft nose 10-15 mins",
      "Saline spray/humidification; ENT care if refractory"
    ],
    "country": "Kenya"
  },
  {
    "id": 197,
    "code": "KE-DIS-197",
    "slug": "sprains_ligament_injuries",
    "name": "Sprains & Ligament Injuries",
    "category": "Trauma & Poisoning",
    "burden_or_status": "Very Common",
    "transmission_or_etiology": "Joint twisting or overstretching (ankles, knees, wrists)",
    "common_symptoms": [
      "Pain",
      "Swelling",
      "Bruising",
      "Joint instability/limited motion"
    ],
    "management_and_prevention": [
      "Rest, ice, compression, elevation (RICE)",
      "Protected mobilization & rehabilitation"
    ],
    "country": "Kenya"
  },
  {
    "id": 198,
    "code": "KE-DIS-198",
    "slug": "snakebite_envenomation",
    "name": "Snakebite Envenomation",
    "category": "Trauma & Poisoning",
    "burden_or_status": "Regional / Rural Emergency",
    "transmission_or_etiology": "Venomous snakebites (vipers, cobras, mambas, puff adders)",
    "common_symptoms": [
      "Fang marks/local swelling/necrosis (cytotoxic)",
      "Ptosis/respiratory weakness (neurotoxic)",
      "Bleeding/coagulopathy"
    ],
    "management_and_prevention": [
      "Immobilize limb & urgent transport to hospital",
      "Antivenom when indicated & airway/respiratory support",
      "Avoid tourniquets/incisions"
    ],
    "country": "Kenya"
  },
  {
    "id": 199,
    "code": "KE-DIS-199",
    "slug": "non_alcoholic_fatty_liver_disease_masld",
    "name": "Non-Alcoholic Fatty Liver Disease (MASLD)",
    "category": "Gastrointestinal & Hepatic",
    "burden_or_status": "Rising NCD",
    "transmission_or_etiology": "Metabolic dysfunction, insulin resistance, obesity, dyslipidemia",
    "common_symptoms": [
      "Often asymptomatic",
      "Mild right upper quadrant discomfort",
      "Fatigue",
      "Elevated liver enzymes"
    ],
    "management_and_prevention": [
      "Weight reduction & regular physical exercise",
      "Glycemic/lipid/BP control",
      "Fibrosis risk monitoring"
    ],
    "country": "Kenya"
  },
  {
    "id": 200,
    "code": "KE-DIS-200",
    "slug": "systemic_lupus_erythematosus_sle",
    "name": "Systemic Lupus Erythematosus (SLE)",
    "category": "Musculoskeletal & Autoimmune",
    "burden_or_status": "Chronic Autoimmune",
    "transmission_or_etiology": "Autoimmune immune-complex deposition, genetic/environmental triggers",
    "common_symptoms": [
      "Malar/butterfly rash",
      "Photosensitivity",
      "Arthralgia/arthritis",
      "Fever",
      "Fatigue",
      "Renal/serosal involvement"
    ],
    "management_and_prevention": [
      "Hydroxychloroquine",
      "Corticosteroids/immunosuppressants per organ involvement",
      "Sun protection & regular monitoring"
    ],
    "country": "Kenya"
  }
];
