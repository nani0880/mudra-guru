import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, BookOpen, Play, Eye } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// Comprehensive mudra dataset
const mudraDataset = [
  {
    id: "anjali",
    name: "Anjali",
    description: "Prayer gesture - palms joined together in front of the chest",
    category: "Common",
    danceForm: ["All Forms"],
    meaning: "Salutation, respect, devotion",
    image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxITERAQExMWFhIVEhIQFxIQFxUVGBcVFhUWFhYXFhYYHiggGBomHhYVITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGxAQGy0lHSUrLS0tLS0tLS0tLSstKysrLS0tLS0uLS0tLS0tLS0tLS0tKy0tLS0tLS0tLS0tLS0tLf/AABEIAMkA+wMBIgACEQEDEQH/xAAcAAEAAgMBAQEAAAAAAAAAAAAABQYDBAcCAQj/xABFEAACAQMBBAYHAwgIBwAAAAAAAQIDBBEhBRIxUQZBYXGBkQcTFCKhsdEyUpIjQ1Nic4KywRUkJTNCVJPhFnKDs8LS8f/EABoBAQADAQEBAAAAAAAAAAAAAAABAgMEBQb/xAAnEQEAAgEEAgICAQUAAAAAAAAAAQIRAwQSITFBIlEFE5EjMkJhcf/aAAwDAQACEQMRAD8A4aAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHQ+iuw7SraUHVo71WpKrme9KOIZaXB/q/Era3GMujbba+4vwp5c8B2vo5sS0or1ToxmpKvRqVJJSmnJShhS6ljPA4/tWzdGvWov83UnTy+vdk0mRW/Jfc7PU2+OftqAAu5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADsPRGnD2W0i4/msyln70k0l45OQQi20lq28JLmzsdvbSoQp0G/7uNOOeeIr/cx1pjqHr/h4/rTP+m7srMalwlrL109HyWJeeHxOc+lG0jT2lcOP2Km5Wj3Sis/FSL5aVt27q4f5yMvxU4ZNX0s7AVS1htGKSnTlGjNLg6cniL71J4/e7Bp9TLu/M6fLTrdyEAGz5oAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEv0StfW3trDq9bGT7oPffwizsO1bRuW995rHgUT0R2CncVqz+1ShGMV21N5N+UWv3mdJuJP1lLCzh72HweNcHLrd2w9j8ZPD5K5Y20nfV1nTep4b4aRReOkOylX2Xd0YYlv0JTil9+HvxS/eiioXNzuXK3nvSlFyb5v1icsebRf9kOPq0oPRy3kux6uPzFcxOXpb+Jvo1n1L8qAmumezFbX93bpYjCrLdXDEJe/BfhkiFOp8tMYAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAe6FKU5RhFZlJqKS623hIDrPoosdyzq1nxq1Go/8sPd+e+We9lhp9e633a6HrZNh6ihRocVCEIZ5tL3n4vLNqo1KPDVv4cEcU2zbL2Nv8IhRtqVJSuaSSbfqnLzmjpHRejNUVvLk14ZKlc017fCD1atYY8Zz+hf9nSxBLw+BaPLu3G6zpcIjrLjvp6soxvLeuuNahiXbKnLGfKUV4HMTuvpw2HKtaUbuGX7NKSlFfo6m6nLwlGPhJ8jhR018PndWMXkABZmAAAAAAAAAAAAAAAAAAAAAAAAAAAAABfPRLsVVbidzP7NBLdT/AEks4fgk33tFDOr+iLS2qv71dr8NOH1M9WcVa6EZvC/3MdEl2sj6dZ53McHjPUSNu8qcuSNKGs1jmckPRp5QO0aMv6UznDVGlpxzHV/U6NaU869TUX8MM5vtmq1td8lRofHeWDouy5vCXca+0zMzCRqUYTpzpzipQlGUJRlqpRksSTXJpn5X6X7Kja3t1bReYU6slHPHdfvRT5tJpeB+qLl4bfU0fmP0jv8AtS9/a/8Aijerh1o6yrYALuYAAAAAAAAAAAAAAAAAAAAAAAAAAAAADrno4hu2MJY4zqS8cuPyicjO19EbZRsrZL9HGXjPMn/EzHXn4unax8p/4stO4xT3VxaybVha6x58SOtd3fxywb9O7Snp1aHPDtiO2ntm0p+2J41dCDz2xnL6lp2Yk4FL6S3e7eW663Rl/H1ln6PXmU0bT5VxhvVaj0jyyfnD0lr+1L39pF+dODP0dLWTT713H539K1Jx2rdfreqku50ofzyX0/LDc/2wqQANXEAAAAAAAAAAAAAAO37R9DVrLLo16tN9Smo1Irw91/ErN/6G7yP91Vo1F2uVOXk018SsXiVppLmwLLe9Adp0s71pUaXXS3av/bbIO72fWpf3lKpD9pCUfmi2UYlrAEjHYN06PtPs9X1GM+t3JbmOaljVaPUIRwAAAAAD6fAB3PYUdy1oQfFUaSfeoJHPOgfRGVzONxWj/VIyabk3H1ksaRjjVpNxy9OvXJ1aNvnTGMM5ta3cQ69tXETMvdrTxHL48TUtpflM56zdryxFkdYv3zOsOuJzLF0orJXdDTX1Kz+Nlm2BBcUUPplc/wBeguVCn8ZzZc+itbMY47maZ7RZZKnFPswcK9N1Dd2hCWNJ21N55tSnF/JeZ3iccor3Tbo7C+tZ0Goeu0dKpJZ3JZTeq1SaWH39hpXpjq15Vw/M4Jm56KX0PtW1XhnMYuSx2OOUyboeji4nQlVp1KUqkcKVBPEk3n3U3o3o1x4rHLN+UeMuLhb6UsE9/wAF7R/ydb8DMNXorfx42dx/pVH8kTyj7OM/SHBIy2DdrjbV130qn0MM9m11xo1F3wkv5DKMS1AZ3aVPuT/C/ofVZVf0c/wy+hKGuDep7GuZcLes+6nN/wAjZo9Fr6f2bO4f/RqJebRGYTxlEAstLoDtOXC0qfvbsf4mjLP0d7TTw7bX9rQ/9xyj7Txt9P0WpntTImF4jJ7ajz+3dxSe+j5KaxrquTI+N2j7K5RPKyJrDze2NtUTjO3pVM9UqcJ5fYmjWrW9J1YUoqSpQgpbjaWr0ikoNpRSWmMaNo+wu4KW9NScVq1TajLGUuLksLXn1niEkqtRpTSbTUar3pJYTScsvPHm9GjTNuOWWI5PtPo3s+PCytu90abfm0ZHsq0XC2oeFKn9DNvjfKTe6/CGvLZ1r/l6P+lT+h8hY2y4W9Fd1OC/kZ20Y5YK8rJ4w8ToUuqlT/BH6GCdnTf5qn+CP0Mkq6RiqXK5kxaTDFCCipUmkovWKisLHWv5+J5jHt0R5nFzxjzPleO6s+ZK0NXadzhYXE0tmJuSb7/A09oXkd5Jvr6yY2ZOKjvcEk2+5GkNqR7ULpVdb20a+OEVTp+UU38Wy9dFpyio4fJnI7m/9ZXr1s536kpeGdPhg6B0Z2xHEeOcRys+BM+TzGXWKUt5J9hrXk1hxX2nmKfLOjZq7MvYyS7j5cRxLeTHLpnjtj2na4pqPXhLwRB7Ke5dRjritF0movHvr3oPX3eK60TdS8zxKvtG7iqsW17qq021pqt5b3Hg8Z1+RnHdsqakYh0B6pSaw5JSw+OeDzntTPO8adW8jxhTdOnlxipShLLSjJvMZS++tMmL2salcWlOnOawkd4+75Ge1Hz2ophbtKpo+5ItXR6jdk4Eme44It3Z9V72k4MSlt1ERtCP5SXh8kZo3pDbSvPyktfu/wAKNK4UtWULG4fMyK5ZDq5CuijTCdjdn2pd4IRXZjrX+gRMJC42o4RlJPCwsv3eGVx34yWOHFG/DaKlLPrFU0j+UjKMlJ7qz70UovDzHRL7JS6209Y+848cSi2td19aWTarbWxODbb3oRxKTbzjTi0m31Gn+DGI+a9RuD3GqVajtdYWpk/pqK/xGWG60KoJNFXe348zxLpFHmThOJWWpTRrToxRWq/SiK6yHvemiXWvFkxCs1le/a4x4Edf7Ri9G+PD6HOLvplng34L6kbW6VzacVBYf33n4f7l407M+dI8yttzBuosPTPeOlvSWNG3lbU2nWnHdlu/4Ita55NrgvE59W2tWln32lyi8fHiaWTWunicyrfdfHjT+WW3rbr7OtE1abWccbslppyZXwWtSJY6etakY9Oq7B6XKOFN4faXS127CaXvJn55hVkuDZuW+16sOEvLQznSlvG4pPnp+gql7Bp6oqG068ffaw9c4lwb5PDTx4o57DpRWxhyfzN5VK+XGS3lmKlutP7WHhtZxlNFOMx5JmtvEuwXG0JNRzVc1o03KLWtOnnG7Fdaaa7F15FOsUq+2tGEYtVZzb0e+mkkoQwo+89eK8DXtelcV1kX7svp1njC/wDrTHKt2lSh0og+syrb8H1lMNcLI7pnqF8Vl7Yi+sLa0eYwYWr2k+K5K7T2otNTbp3qYMJv2nBDbQvPykvD5IzRrpkRtGr+Ul4fJFqovHSB/pNczxLaq5lUlX5teZildx+95akxVTlEeZWiptft8jTudrPBX5X0e0xSvuzzZaNOVZ1aR7Ssb+W/GWeDT5rxT0a7CU2lWc6MKmVvU6kqb3d2KUZax0SWZN57lHlwqMruXYjfsduypqScVNTjuSUutdT7Hp8+Zb9c4Z/tplux2hNLGTFU2o+ufkQtxWcpOT0z1LguxGItGlHtE7mfUJl7ZxzZiqbbqPgkviRYLRp1Zzr3n22a19Ulxk+5aGsAWiMMptM+QAEoAAAAAAAADolK8t6lvCUYveqU6cascxxGrSlCTlCK95ZcevTXGdTnZmoXMofZeCl658L0mIntP9L7vMqKjOp9mc2pYS95pZjFPRPc69eHYQKup8/PBjq1HJuT4s8ExWMdk3nPUtuN9LrXloZYbQ718SPAmlVo17x7S8NofreeUZ4X8uefEgQV/XDSNzPuFlp7UmsEja7ea4spkajXWz2rmXPzKzpLxuY9w6NbbfXMxXe1k5t93yRQ4XzXV5aCV83/APSI05TbXrMNQAG7iAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/9k= ",
    difficulty: "Beginner",
    symbolism: "Divine greeting, spiritual connection"
  },
  {
    id: "pataka",
    name: "Pataka",
    description: "Flag-like hand position with extended fingers",
    category: "Asamyukta",
    danceForm: ["Bharatanatyam", "Kathak"],
    meaning: "Flag, cloud, river, forest",
    image: "https://images.unsplash.com/photo-1511858776089-9fd29d2fa6d2?w=150&h=150&fit=crop&auto=format",
    difficulty: "Beginner", 
    symbolism: "Movement, flow, natural elements"
  },
  {
    id: "ardhachandra",
    name: "Ardhachandra", 
    description: "Half moon shaped hand gesture",
    category: "Asamyukta",
    danceForm: ["Bharatanatyam", "Odissi"],
    meaning: "Half moon, crescent",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=150&h=150&fit=crop&auto=format",
    difficulty: "Intermediate",
    symbolism: "Celestial beauty, time cycles"
  },
  {
    id: "mayura",
    name: "Mayura",
    description: "Peacock gesture representing grace and beauty",
    category: "Asamyukta", 
    danceForm: ["Bharatanatyam", "Kuchipudi"],
    meaning: "Peacock, beauty, pride",
    image: "https://images.unsplash.com/photo-1645264090488-a019de493023?w=150&h=150&fit=crop&auto=format",
    difficulty: "Intermediate",
    symbolism: "Divine vehicle, artistic expression"
  },
  {
    id: "kartarimukha",
    name: "Kartarimukha",
    description: "Scissors-like position with two fingers extended",
    category: "Asamyukta",
    danceForm: ["Kathak", "Manipuri"],
    meaning: "Scissors, lightning, separation",
    image: "https://images.unsplash.com/photo-1740456952709-7bf505a09b8a?w=150&h=150&fit=crop&auto=format", 
    difficulty: "Advanced",
    symbolism: "Sharp decisions, divine power"
  },
  {
    id: "bhramara",
    name: "Bhramara",
    description: "Bee gesture with curved fingers",
    category: "Asamyukta",
    danceForm: ["Bharatanatyam", "Mohiniyattam"],
    meaning: "Bee, humming, seeking nectar",
    image: "https://images.unsplash.com/photo-1511858776089-9fd29d2fa6d2?w=150&h=150&fit=crop&auto=format",
    difficulty: "Intermediate",
    symbolism: "Devotion, spiritual seeking"
  },
  {
    id: "hamsasya",
    name: "Hamsasya",
    description: "Swan's beak gesture",
    category: "Asamyukta",
    danceForm: ["Odissi", "Mohiniyattam"],
    meaning: "Swan, purity, elegance",
    image: "https://images.unsplash.com/photo-1645264090488-a019de493023?w=150&h=150&fit=crop&auto=format",
    difficulty: "Advanced",
    symbolism: "Soul's purity, divine grace"
  },
  {
    id: "sandamsha",
    name: "Sandamsha",
    description: "Crab-like gesture with pinching motion",
    category: "Asamyukta",
    danceForm: ["Bharatanatyam", "Kuchipudi"],
    meaning: "Crab, grasping, holding",
    image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=150&h=150&fit=crop&auto=format",
    difficulty: "Intermediate",
    symbolism: "Protection, tenacity"
  },
  {
    id: "kapittha",
    name: "Kapittha",
    description: "Wood apple gesture with rounded fingers",
    category: "Asamyukta",
    danceForm: ["Bharatanatyam", "Kathak"],
    meaning: "Wood apple, offering, abundance",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=150&h=150&fit=crop&auto=format",
    difficulty: "Beginner",
    symbolism: "Nature's bounty, offering to divine"
  },
  {
    id: "shikhara",
    name: "Shikhara",
    description: "Peak or tower gesture pointing upward",
    category: "Asamyukta", 
    danceForm: ["Odissi", "Bharatanatyam"],
    meaning: "Mountain peak, temple spire",
    image: "https://images.unsplash.com/photo-1740456952709-7bf505a09b8a?w=150&h=150&fit=crop&auto=format",
    difficulty: "Intermediate",
    symbolism: "Spiritual ascension, reaching divine"
  },
  {
    id: "anjali_hasta",
    name: "Anjali Hasta",
    description: "Combined hands in prayer formation",
    category: "Samyukta",
    danceForm: ["All Forms"],
    meaning: "Unified prayer, complete devotion",
    image: "https://images.unsplash.com/photo-1511858776089-9fd29d2fa6d2?w=150&h=150&fit=crop&auto=format",
    difficulty: "Beginner",
    symbolism: "Unity of body and soul"
  },
  {
    id: "pushpaputa",
    name: "Pushpaputa",
    description: "Cupped hands holding flowers",
    category: "Samyukta",
    danceForm: ["Bharatanatyam", "Kuchipudi"],
    meaning: "Flower offering, devotion",
    image: "https://images.unsplash.com/photo-1645264090488-a019de493023?w=150&h=150&fit=crop&auto=format",
    difficulty: "Intermediate", 
    symbolism: "Pure offering, spiritual fragrance"
  }
];

const categories = ["All", "Common", "Asamyukta", "Samyukta"];
const danceForms = ["All", "Bharatanatyam", "Kathak", "Odissi", "Kuchipudi", "Manipuri", "Mohiniyattam"];
const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];

export const DatasetExplorer = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDanceForm, setSelectedDanceForm] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");

  // Filter mudras based on search and filters
  const filteredMudras = mudraDataset.filter(mudra => {
    const matchesSearch = mudra.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         mudra.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         mudra.meaning.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "All" || mudra.category === selectedCategory;
    const matchesDanceForm = selectedDanceForm === "All" || 
                            mudra.danceForm.includes(selectedDanceForm) ||
                            mudra.danceForm.includes("All Forms");
    const matchesDifficulty = selectedDifficulty === "All" || mudra.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesDanceForm && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "text-green-600 bg-green-100 dark:bg-green-900/20";
      case "Intermediate": return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20";
      case "Advanced": return "text-red-600 bg-red-100 dark:bg-red-900/20";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Common": return "text-blue-600 bg-blue-100 dark:bg-blue-900/20";
      case "Asamyukta": return "text-purple-600 bg-purple-100 dark:bg-purple-900/20";
      case "Samyukta": return "text-orange-600 bg-orange-100 dark:bg-orange-900/20";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Mudra Library
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive collection of classical Indian dance mudras with detailed descriptions and cultural context.
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="max-w-4xl mx-auto mb-8 animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Search & Filter
            </CardTitle>
            <CardDescription>
              Find specific mudras by name, meaning, or dance form
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search mudras by name, description, or meaning..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filters */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Category</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Dance Form</label>
                <Select value={selectedDanceForm} onValueChange={setSelectedDanceForm}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {danceForms.map(form => (
                      <SelectItem key={form} value={form}>
                        {form}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Difficulty</label>
                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {difficulties.map(difficulty => (
                      <SelectItem key={difficulty} value={difficulty}>
                        {difficulty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Showing {filteredMudras.length} of {mudraDataset.length} mudras</span>
              {(searchQuery || selectedCategory !== "All" || selectedDanceForm !== "All" || selectedDifficulty !== "All") && (
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                    setSelectedDanceForm("All");
                    setSelectedDifficulty("All");
                  }}
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Mudra Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {filteredMudras.map((mudra, index) => (
            <Card 
              key={mudra.id}
              className="cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-elegant animate-fade-in group"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <CardHeader className="text-center pb-4">
                <div className="mb-4 group-hover:animate-float flex justify-center">
                  <img
                    src={mudra.image}
                    alt={mudra.name}
                    className="w-16 h-16 object-cover rounded-xl shadow-md"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget as HTMLImageElement;
                      target.onerror = null;
                      target.src = `https://placehold.co/150x150?text=${encodeURIComponent(mudra.name)}`;
                    }}
                  />
                </div>
                <CardTitle className="text-lg font-bold">
                  {mudra.name}
                </CardTitle>
                <CardDescription className="text-sm line-clamp-2">
                  {mudra.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  <Badge className={`text-xs ${getCategoryColor(mudra.category)}`}>
                    {mudra.category}
                  </Badge>
                  <Badge className={`text-xs ${getDifficultyColor(mudra.difficulty)}`}>
                    {mudra.difficulty}
                  </Badge>
                </div>

                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium text-muted-foreground">Meaning:</span>
                    <p className="text-xs mt-1">{mudra.meaning}</p>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">Dance Forms:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {mudra.danceForm.map(form => (
                        <Badge key={form} variant="outline" className="text-xs">
                          {form}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full text-xs">
                      <Eye className="w-3 h-3 mr-2" />
                      View Details
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle className="text-center">
                        <div className="mb-4 flex justify-center">
                          <img
                            src={mudra.image}
                            alt={mudra.name}
                            className="w-24 h-24 object-cover rounded-xl shadow-lg"
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              const target = e.currentTarget as HTMLImageElement;
                              target.onerror = null;
                              target.src = `https://placehold.co/150x150?text=${encodeURIComponent(mudra.name)}`;
                            }}
                          />
                        </div>
                        {mudra.name}
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Description</h4>
                        <p className="text-sm text-muted-foreground">{mudra.description}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2">Meaning & Symbolism</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          <span className="font-medium">Literal:</span> {mudra.meaning}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium">Symbolic:</span> {mudra.symbolism}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <Badge className={`text-xs ${getCategoryColor(mudra.category)}`}>
                          {mudra.category}
                        </Badge>
                        <Badge className={`text-xs ${getDifficultyColor(mudra.difficulty)}`}>
                          {mudra.difficulty}
                        </Badge>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Found in Dance Forms</h4>
                        <div className="flex flex-wrap gap-1">
                          {mudra.danceForm.map(form => (
                            <Badge key={form} variant="outline" className="text-xs">
                              {form}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredMudras.length === 0 && (
          <Card className="max-w-md mx-auto text-center mt-8">
            <CardContent className="py-8">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-medium mb-2">No mudras found</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Try adjusting your search terms or filters
              </p>
              <Button 
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                  setSelectedDanceForm("All");
                  setSelectedDifficulty("All");
                }}
              >
                Reset Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};