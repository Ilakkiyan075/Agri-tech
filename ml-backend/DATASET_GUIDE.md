# Rice Disease Dataset Download Guide

## Option 1: Kaggle Dataset (Recommended)

### 1. Install Kaggle CLI
```bash
pip install kaggle
```

### 2. Setup Kaggle API Credentials
1. Go to https://www.kaggle.com/account
2. Scroll to "API" section
3. Click "Create New API Token"
4. Save `kaggle.json` to:
   - Windows: `C:\Users\<username>\.kaggle\kaggle.json`
   - Linux/Mac: `~/.kaggle/kaggle.json`

### 3. Download Rice Disease Dataset
```bash
# Option A: Rice Leaf Diseases Dataset
kaggle datasets download -d minhhuy2810/rice-diseases-image-dataset
unzip rice-diseases-image-dataset.zip -d ml-backend/training/data/raw

# Option B: Plant Village Rice Dataset  
kaggle datasets download -d emmarex/plantdisease
unzip plantdisease.zip -d ml-backend/training/data/raw
```

## Option 2: Manual Download

### Recommended Datasets:
1. **Rice Leaf Diseases** (Kaggle)
   - URL: https://www.kaggle.com/datasets/minhhuy2810/rice-diseases-image-dataset
   - Size: ~500MB
   - Classes: 10 rice diseases
   - Images: ~10,000

2. **PlantVillage Rice** (Kaggle)
   - URL: https://www.kaggle.com/datasets/emmarex/plantdisease
   - Filter for rice images only

3. **UCI Rice Disease Dataset**
   - URL: https://archive.ics.uci.edu/ml/datasets/Rice+Leaf+Diseases

### Manual Download Steps:
1. Download ZIP file from Kaggle
2. Extract to `ml-backend/training/data/raw/`
3. Organize into folders by disease class

## Expected Directory Structure

After download and extraction:

```
ml-backend/training/data/raw/
├── Bacterial_Leaf_Blight/
│   ├── image1.jpg
│   ├── image2.jpg
│   └── ...
├── Brown_Spot/
│   ├── image1.jpg
│   └── ...
├── Blast_Disease/
├── Healthy_Rice/
├── Tungro/
├── Sheath_Blight/
├── Leaf_Smut/
├── False_Smut/
├── Nutrient_Deficiency/
└── Pest_Damage/
```

## Alternative: Use Sample Dataset

If you can't download the full dataset, you can use a smaller sample for testing:

```bash
# Create sample dataset with placeholder images
python training/create_sample_dataset.py
```

## Next Steps

After downloading:

1. **Prepare Dataset**:
   ```bash
   cd ml-backend
   python training/dataset_prep.py
   ```

2. **Train CNN**:
   ```bash
   python training/train_cnn.py
   ```

3. **Train Random Forest**:
   ```bash
   python training/train_rf.py
   ```

## Dataset Statistics

Target dataset size:
- **Training**: ~7,000 images (70%)
- **Validation**: ~1,500 images (15%)
- **Test**: ~1,500 images (15%)
- **Total**: ~10,000 images

Minimum per class: 100 images

## Troubleshooting

### Issue: Kaggle API not working
**Solution**: Make sure `kaggle.json` is in the correct location and has proper permissions:
```bash
chmod 600 ~/.kaggle/kaggle.json  # Linux/Mac
```

### Issue: Not enough images
**Solution**: Use data augmentation in training scripts (already implemented)

### Issue: Unbalanced classes
**Solution**: Training scripts handle class imbalance with weighted loss

## Quick Start (No Dataset)

To test the API without training models:

1. The API will use mock predictions
2. You can still test the endpoints
3. Models will return fallback predictions

```bash
cd ml-backend
uvicorn app.main:app --reload
```

Visit: http://localhost:8000/docs for API documentation
