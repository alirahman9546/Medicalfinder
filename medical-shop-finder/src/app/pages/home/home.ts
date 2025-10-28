import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit {
  showSplash = true;
  searchText = '';
  selectedLocation = '';
  selectedShop: any = null;
  cart: any[] = [];
  cartCount = 0;
  showCart = false;
  locations = ['Bairagania', 'Riga', 'Dhaka', 'Pachpakdi','Sitamarhi' ];

  // dummy data for now
medicalShops = [
  { 
    name: 'Mala Medical Hall', 
    location: 'Bairagania', 
    phone: '6207508904',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop&auto=format',
    rating: 4.5,
    medicines: [
      { name: 'Paracetamol 500mg', price: '₹5', stock: 'Available', category: 'Pain Relief', usage: 'For fever and mild to moderate pain relief' },
      { name: 'Amoxicillin 250mg', price: '₹15', stock: 'Available', category: 'Antibiotic', usage: 'Treats bacterial infections like pneumonia, bronchitis' },
      { name: 'Cetirizine 10mg', price: '₹8', stock: 'Available', category: 'Antihistamine', usage: 'Relieves allergy symptoms, hay fever, skin rashes' },
      { name: 'Omeprazole 20mg', price: '₹12', stock: 'Available', category: 'Antacid', usage: 'Reduces stomach acid, treats GERD and ulcers' },
      { name: 'Metformin 500mg', price: '₹18', stock: 'Available', category: 'Diabetes', usage: 'Controls blood sugar levels in type 2 diabetes' },
      { name: 'Ibuprofen 400mg', price: '₹7', stock: 'Available', category: 'Pain Relief', usage: 'Anti-inflammatory for arthritis and muscle pain' },
      { name: 'Azithromycin 500mg', price: '₹25', stock: 'Available', category: 'Antibiotic', usage: 'Treats respiratory infections and skin infections' },
      { name: 'Loratadine 10mg', price: '₹6', stock: 'Available', category: 'Antihistamine', usage: 'Non-drowsy allergy relief for sneezing and runny nose' },
      { name: 'Pantoprazole 40mg', price: '₹20', stock: 'Available', category: 'Antacid', usage: 'Proton pump inhibitor for acid reflux treatment' },
      { name: 'Glipizide 5mg', price: '₹22', stock: 'Available', category: 'Diabetes', usage: 'Stimulates insulin release in type 2 diabetes' }
    ]
  },
  { 
    name: 'ChandraLok', 
    location: 'Bairagania', 
    phone: '9123456789',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=250&fit=crop',
    rating: 4.2,
    medicines: [
      { name: 'Aspirin 75mg', price: '₹6', stock: 'Available', category: 'Cardiovascular', usage: 'Prevents heart attacks and strokes, blood thinner' },
      { name: 'Ibuprofen 400mg', price: '₹10', stock: 'Available', category: 'Pain Relief', usage: 'Reduces inflammation, fever, and pain' },
      { name: 'Loratadine 10mg', price: '₹7', stock: 'Available', category: 'Antihistamine', usage: '24-hour allergy relief without drowsiness' },
      { name: 'Ranitidine 150mg', price: '₹9', stock: 'Available', category: 'Antacid', usage: 'Reduces stomach acid production' },
      { name: 'Diclofenac 50mg', price: '₹12', stock: 'Available', category: 'Pain Relief', usage: 'Strong anti-inflammatory for severe pain' },
      { name: 'Ciprofloxacin 500mg', price: '₹18', stock: 'Available', category: 'Antibiotic', usage: 'Broad-spectrum antibiotic for various infections' },
      { name: 'Fexofenadine 120mg', price: '₹15', stock: 'Available', category: 'Antihistamine', usage: 'Advanced allergy relief, non-sedating' },
      { name: 'Famotidine 40mg', price: '₹11', stock: 'Available', category: 'Antacid', usage: 'H2 blocker for acid reflux and ulcers' },
      { name: 'Atorvastatin 20mg', price: '₹35', stock: 'Available', category: 'Cardiovascular', usage: 'Lowers cholesterol and prevents heart disease' },
      { name: 'Losartan 50mg', price: '₹28', stock: 'Available', category: 'Cardiovascular', usage: 'Blood pressure medication, ACE inhibitor' }
    ]
  },
  { 
    name: 'CareWell Medicals', 
    location: 'Riga', 
    phone: '9876512345',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop',
    rating: 4.7,
    medicines: [
      { name: 'Ciprofloxacin 500mg', price: '₹25', stock: 'Available', category: 'Antibiotic', usage: 'Treats urinary tract infections and respiratory infections' },
      { name: 'Diclofenac 50mg', price: '₹12', stock: 'Available', category: 'Pain Relief', usage: 'NSAID for arthritis, muscle pain, and inflammation' },
      { name: 'Fexofenadine 120mg', price: '₹15', stock: 'Available', category: 'Antihistamine', usage: 'Long-lasting allergy relief, non-drowsy formula' },
      { name: 'Pantoprazole 40mg', price: '₹20', stock: 'Available', category: 'Antacid', usage: 'Proton pump inhibitor for severe acid reflux' },
      { name: 'Glimepiride 2mg', price: '₹22', stock: 'Available', category: 'Diabetes', usage: 'Stimulates pancreas to produce more insulin' },
      { name: 'Levofloxacin 500mg', price: '₹30', stock: 'Available', category: 'Antibiotic', usage: 'Powerful antibiotic for serious bacterial infections' },
      { name: 'Naproxen 500mg', price: '₹14', stock: 'Available', category: 'Pain Relief', usage: 'Long-acting pain reliever for chronic conditions' },
      { name: 'Montelukast 10mg', price: '₹18', stock: 'Available', category: 'Respiratory', usage: 'Prevents asthma attacks and treats seasonal allergies' },
      { name: 'Esomeprazole 40mg', price: '₹25', stock: 'Available', category: 'Antacid', usage: 'Advanced acid suppression for GERD treatment' },
      { name: 'Sitagliptin 100mg', price: '₹45', stock: 'Available', category: 'Diabetes', usage: 'DPP-4 inhibitor for type 2 diabetes management' }
    ]
  },
  { 
    name: 'HealthCare Store', 
    location: 'Riga', 
    phone: '9998887777',
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&h=250&fit=crop',
    rating: 4.3,
    medicines: [
      { name: 'Azithromycin 250mg', price: '₹30', stock: 'Available', category: 'Antibiotic' },
      { name: 'Tramadol 50mg', price: '₹18', stock: 'Available', category: 'Pain Relief' },
      { name: 'Montelukast 10mg', price: '₹25', stock: 'Available', category: 'Respiratory' },
      { name: 'Esomeprazole 20mg', price: '₹28', stock: 'Available', category: 'Antacid' }
    ]
  },
  { 
    name: 'LifeLine Pharmacy', 
    location: 'Sitamarhi', 
    phone: '7894561230',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=250&fit=crop',
    rating: 4.6,
    medicines: [
      { name: 'Cefixime 200mg', price: '₹35', stock: 'Available', category: 'Antibiotic' },
      { name: 'Naproxen 500mg', price: '₹14', stock: 'Available', category: 'Pain Relief' },
      { name: 'Levocetirizine 5mg', price: '₹12', stock: 'Available', category: 'Antihistamine' },
      { name: 'Rabeprazole 20mg', price: '₹24', stock: 'Available', category: 'Antacid' },
      { name: 'Glibenclamide 5mg', price: '₹16', stock: 'Available', category: 'Diabetes' }
    ]
  },
  { 
    name: 'Nawin Medical Hall', 
    location: 'Sitamarhi', 
    phone: '9012345678',
    image: 'https://images.unsplash.com/photo-1576671081837-49000212a370?w=400&h=250&fit=crop',
    rating: 4.1,
    medicines: [
      { name: 'Amoxicillin + Clavulanate', price: '₹45', stock: 'Available', category: 'Antibiotic' },
      { name: 'Ketorolac 10mg', price: '₹20', stock: 'Available', category: 'Pain Relief' },
      { name: 'Desloratadine 5mg', price: '₹18', stock: 'Available', category: 'Antihistamine' },
      { name: 'Lansoprazole 30mg', price: '₹32', stock: 'Available', category: 'Antacid' }
    ]
  },
  { 
    name: 'Wellness Pharma', 
    location: 'Dhaka', 
    phone: '8765432109',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=250&fit=crop',
    rating: 4.8,
    medicines: [
      { name: 'Cefpodoxime 200mg', price: '₹40', stock: 'Available', category: 'Antibiotic' },
      { name: 'Meloxicam 15mg', price: '₹22', stock: 'Available', category: 'Pain Relief' },
      { name: 'Bilastine 20mg', price: '₹25', stock: 'Available', category: 'Antihistamine' },
      { name: 'Dexlansoprazole 30mg', price: '₹45', stock: 'Available', category: 'Antacid' },
      { name: 'Pioglitazone 15mg', price: '₹35', stock: 'Available', category: 'Diabetes' }
    ]
  },
  { 
    name: 'GoodHealth Medicals', 
    location: 'Dhaka', 
    phone: '9856231470',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop',
    rating: 4.4,
    medicines: [
      { name: 'Levofloxacin 500mg', price: '₹50', stock: 'Available', category: 'Antibiotic' },
      { name: 'Celecoxib 200mg', price: '₹28', stock: 'Available', category: 'Pain Relief' },
      { name: 'Rupatadine 10mg', price: '₹30', stock: 'Available', category: 'Antihistamine' },
      { name: 'Vonoprazan 20mg', price: '₹55', stock: 'Available', category: 'Antacid' }
    ]
  },
  { 
    name: 'MedCare Store', 
    location: 'Sitamarhi', 
    phone: '9632587410',
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&h=250&fit=crop',
    rating: 4.0,
    medicines: [
      { name: 'Cefuroxime 250mg', price: '₹38', stock: 'Available', category: 'Antibiotic' },
      { name: 'Etoricoxib 60mg', price: '₹32', stock: 'Available', category: 'Pain Relief' },
      { name: 'Olopatadine 0.1%', price: '₹35', stock: 'Available', category: 'Eye Care' },
      { name: 'Famotidine 40mg', price: '₹15', stock: 'Available', category: 'Antacid' }
    ]
  },
  { 
    name: 'Green Cross Pharmacy', 
    location: 'Bairagania', 
    phone: '9990011223',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=250&fit=crop',
    rating: 4.5,
    medicines: [
      { name: 'Cefadroxil 500mg', price: '₹28', stock: 'Available', category: 'Antibiotic' },
      { name: 'Aceclofenac 100mg', price: '₹16', stock: 'Available', category: 'Pain Relief' },
      { name: 'Emedastine 0.05%', price: '₹40', stock: 'Available', category: 'Eye Care' },
      { name: 'Nizatidine 150mg', price: '₹18', stock: 'Available', category: 'Antacid' }
    ]
  }
];



  constructor(private router: Router) {}

  ngOnInit(): void {
    setTimeout(() => {
      this.showSplash = false;
    }, 1500);
  }

  logout() {
    this.router.navigate(['/login']);
  }

  selectShop(shop: any) {
    this.selectedShop = shop;
  }

  goBack() {
    this.selectedShop = null;
    // Optional: Clear search filters when going back
    // this.searchText = '';
    // this.selectedLocation = '';
  }

  addToCart(medicine: any, shop: any) {
    const cartItem = {
      ...medicine,
      shopName: shop.name,
      shopLocation: shop.location,
      shopPhone: shop.phone,
      quantity: 1
    };
    
    const existingItem = this.cart.find(item => 
      item.name === medicine.name && item.shopName === shop.name
    );
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push(cartItem);
    }
    
    this.updateCartCount();
  }

  removeFromCart(index: number) {
    this.cart.splice(index, 1);
    this.updateCartCount();
  }

  updateCartCount() {
    this.cartCount = this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  toggleCart() {
    this.showCart = !this.showCart;
  }

  buyNow(medicine: any, shop: any) {
    // Add to cart first
    this.addToCart(medicine, shop);
    // Show cart
    this.showCart = true;
  }

  getCartTotal() {
    return this.cart.reduce((total, item) => {
      const price = parseInt(item.price.replace('₹', ''));
      return total + (price * item.quantity);
    }, 0);
  }

  get filteredShops() {
    return this.medicalShops.filter(shop =>
      shop.name.toLowerCase().includes(this.searchText.toLowerCase()) &&
      (this.selectedLocation === '' || shop.location === this.selectedLocation)
    );
  }
}
