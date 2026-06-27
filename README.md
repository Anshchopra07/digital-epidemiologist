# AI-Powered Digital Epidemiologist

### Enhancing Data Monitoring for Health Solutions

An advanced, end-to-end healthcare platform that integrates point-of-care **AI medical image diagnostics** with real-time, population-level **epidemiological disease surveillance**. The platform screens medical scans (Chest X-Rays, Skin Lesions, Retinal Scans, Blood Smears) and automatically aggregates metadata to map outbreak trends, trigger threshold alerts, and help public health agencies combat infectious diseases.

---

## 🌟 UN SDG 3 Alignment

This platform is directly engineered to support the **United Nations Sustainable Development Goal 3: Good Health and Well-being**, specifically targets:
* **Target 3.3 (Combat Communicable Diseases):** Employs deep-learning classifiers to detect and report Tuberculosis, Malaria, and respiratory infections rapidly.
* **Target 3.d (Early Warning & Risk Management):** Implements automated anomaly detection algorithms that warn regional departments when localized case counts exceed standard deviations.

---

## 📂 Project Structure

```text
├── fastapi_app/
│   └── main.py              # FastAPI server hosting PyTorch/TensorFlow CNN predictions
├── prisma/
│   └── schema.prisma        # Prisma ORM schema for Neon PostgreSQL database
├── src/
│   ├── app/
│   │   ├── api/             # Next.js API routes (predict, history, statistics, alerts)
│   │   ├── about/           # About Project details & Kaggle dataset scripts
│   │   ├── alerts/          # Outbreak Warning screen
│   │   ├── analytics/       # Epidemiological chart widgets (Recharts)
│   │   ├── dashboard/       # Diagnostic image upload workspace
│   │   ├── history/         # Audit table for diagnostic scans
│   │   ├── login/           # Authentication portal
│   │   └── signup/          # Station registration portal
│   ├── components/          # Reusable Navbar, Sidebar, Layout containers
│   ├── context/             # Global React AppContext & state persistence (localStorage)
│   └── utils/               # Mock data blueprints & prediction algorithms
├── datasets/                # Local datasets folder (Kaggle weight files training target)
└── README.md                # Setup & operations manual
```

---

## 🚀 Getting Started

### 1. Next.js Frontend Installation
From the project root folder:
```bash
# Install dependencies
npm install

# Start Next.js development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the client.

### 2. FastAPI AI Model Server Setup
Navigate to the `fastapi_app` directory to spin up the CNN inference server:
```bash
# Navigate to FastAPI folder
cd fastapi_app

# Install Python requirements
pip install fastapi uvicorn pillow pydantic python-multipart

# Start the uvicorn development server
uvicorn main:app --reload --port 8000
```
API docs will be available at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

*To redirect Next.js `/api/predict` queries to your FastAPI server, update the `fetch` block inside `src/app/api/predict/route.ts` to reference `http://127.0.0.1:8000/predict`.*

### 3. Database Sync with Prisma
Ensure you have a PostgreSQL or Neon Serverless instance connection string, then configure your environment file:
1. Create a `.env` file at the project root:
   ```env
   DATABASE_URL="postgresql://username:password@ep-host-12345.us-east-2.aws.neon.tech/epidemiologist?sslmode=require"
   ```
2. Sync your database tables:
   ```bash
   npx prisma db push
   ```
3. Open database editor (optional):
   ```bash
   npx prisma studio
   ```

---

## 📊 Kaggle Datasets & Local Setup

To train or test the CNN classifiers, download the datasets from Kaggle. Create a `/datasets` folder in the root directory and organize them as follows:

### 1. Chest X-Ray (Pneumonia)
* **Kaggle Source:** `paultimothymooney/chest-xray-pneumonia`
* **Download Command:**
  ```bash
  kaggle datasets download -d paultimothymooney/chest-xray-pneumonia
  ```
* **Directory Structure:**
  ```text
  datasets/
  └── chest_xray/
      ├── train/
      │   ├── NORMAL/
      │   └── PNEUMONIA/
      └── test/
          ├── NORMAL/
          └── PNEUMONIA/
  ```

### 2. Malaria Cell Images
* **Kaggle Source:** `iarunava/cell-images-for-detecting-malaria`
* **Download Command:**
  ```bash
  kaggle datasets download -d iarunava/cell-images-for-detecting-malaria
  ```
* **Directory Structure:**
  ```text
  datasets/
  └── malaria/
      └── cell_images/
          ├── Parasitized/
          └── Uninfected/
  ```

### 3. Skin Cancer (ISIC 2019 Lesions)
* **Kaggle Source:** `nodoubtsisters/isic-2019-skin-lesion-images`
* **Download Command:**
  ```bash
  kaggle datasets download -d nodoubtsisters/isic-2019-skin-lesion-images
  ```
* **Directory Structure:**
  ```text
  datasets/
  └── skin_lesions/
      ├── ISIC_2019_Training_Input/
      └── ISIC_2019_Training_GroundTruth.csv
  ```

### 4. Diabetic Retinopathy Retina Images
* **Kaggle Source:** `prasunroy/diabetic-retinopathy-image-dataset`
* **Download Command:**
  ```bash
  kaggle datasets download -d prasunroy/diabetic-retinopathy-image-dataset
  ```
* **Directory Structure:**
  ```text
  datasets/
  └── retina_scans/
      ├── healthy/
      └── diseased/
  ```

---

## 🔒 Security & HIPAA compliance
In a live deployment:
1. **Anonymization:** Strip Patient Health Information (PHI) metadata from image tags prior to transmission.
2. **Access Control:** Enforce role-based access controls (RBAC) separating diagnostic providers from surveillance researchers.
3. **Data Transit:** All connections must be over SSL/TLS (HTTPS).
