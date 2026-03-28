'use client';

import { useState } from 'react';
import { Eye, EyeOff, X, Check, AlertCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  defaultTab?: 'login' | 'register';
}

interface PasswordValidation {
  minLength: boolean;
  hasUppercase: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
}

export function AuthModal({ open, onClose, defaultTab = 'login' }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(defaultTab);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Login form
  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  });
  
  // Register form
  const [registerData, setRegisterData] = useState({
    fullName: '',
    email: '',
    gender: '',
    birthDate: '',
    idNumber: '',
    phone: '',
    username: '',
    password: '',
    confirmPassword: ''
  });

  const [passwordValidation, setPasswordValidation] = useState<PasswordValidation>({
    minLength: false,
    hasUppercase: false,
    hasNumber: false,
    hasSpecial: false
  });

  const validatePassword = (password: string): PasswordValidation => {
    return {
      minLength: password.length >= 12,
      hasUppercase: /[A-Z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecial: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
    };
  };

  const handlePasswordChange = (password: string) => {
    setRegisterData(prev => ({ ...prev, password }));
    setPasswordValidation(validatePassword(password));
  };

  const isPasswordValid = Object.values(passwordValidation).every(Boolean);
  const passwordsMatch = registerData.password === registerData.confirmPassword && registerData.confirmPassword !== '';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login:', loginData);
    onClose();
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPasswordValid || !passwordsMatch) return;
    // Handle register logic here
    console.log('Register:', registerData);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-[75vw] md:max-w-2xl p-0 overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>Dang nhap / Dang ky</DialogTitle>
        </DialogHeader>
        
        <div className="p-6 md:p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">Chao mung den voi StayEase</h2>
            <p className="text-muted-foreground mt-1">Dang nhap de trai nghiem dich vu tot hon</p>
          </div>

          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'login' | 'register')}>
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">Dang nhap</TabsTrigger>
              <TabsTrigger value="register">Dang ky</TabsTrigger>
            </TabsList>

            {/* Login Tab */}
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-username">Ten dang nhap / Email</Label>
                  <Input
                    id="login-username"
                    type="text"
                    placeholder="Nhap ten dang nhap hoac email"
                    value={loginData.username}
                    onChange={(e) => setLoginData(prev => ({ ...prev, username: e.target.value }))}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="login-password">Mat khau</Label>
                  <div className="relative">
                    <Input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Nhap mat khau"
                      value={loginData.password}
                      onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-border" />
                    <span className="text-muted-foreground">Ghi nho dang nhap</span>
                  </label>
                  <a href="#" className="text-primary hover:underline">Quen mat khau?</a>
                </div>

                <Button type="submit" className="w-full" size="lg">
                  Dang nhap
                </Button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Hoac</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" type="button">
                    <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Google
                  </Button>
                  <Button variant="outline" type="button">
                    <svg className="h-4 w-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Facebook
                  </Button>
                </div>
              </form>
            </TabsContent>

            {/* Register Tab */}
            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Ho va ten *</Label>
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Nguyen Van A"
                      value={registerData.fullName}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, fullName: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@email.com"
                      value={registerData.email}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender">Gioi tinh *</Label>
                    <Select
                      value={registerData.gender}
                      onValueChange={(value) => setRegisterData(prev => ({ ...prev, gender: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Chon gioi tinh" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Nam</SelectItem>
                        <SelectItem value="female">Nu</SelectItem>
                        <SelectItem value="other">Khac</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="birthDate">Ngay sinh *</Label>
                    <Input
                      id="birthDate"
                      type="date"
                      value={registerData.birthDate}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, birthDate: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="idNumber">CMND/CCCD *</Label>
                    <Input
                      id="idNumber"
                      type="text"
                      placeholder="Nhap so CMND/CCCD"
                      value={registerData.idNumber}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, idNumber: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">So dien thoai *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="0912345678"
                      value={registerData.phone}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, phone: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="reg-username">Ten dang nhap *</Label>
                    <Input
                      id="reg-username"
                      type="text"
                      placeholder="Chon ten dang nhap"
                      value={registerData.username}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, username: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reg-password">Mat khau *</Label>
                    <div className="relative">
                      <Input
                        id="reg-password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Nhap mat khau"
                        value={registerData.password}
                        onChange={(e) => handlePasswordChange(e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Xac nhan mat khau *</Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Nhap lai mat khau"
                        value={registerData.confirmPassword}
                        onChange={(e) => setRegisterData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Password Requirements */}
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <p className="text-sm font-medium mb-2">Yeu cau mat khau:</p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className={cn(
                      'flex items-center gap-2',
                      passwordValidation.minLength ? 'text-green-600' : 'text-muted-foreground'
                    )}>
                      {passwordValidation.minLength ? <Check className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                      It nhat 12 ky tu
                    </div>
                    <div className={cn(
                      'flex items-center gap-2',
                      passwordValidation.hasUppercase ? 'text-green-600' : 'text-muted-foreground'
                    )}>
                      {passwordValidation.hasUppercase ? <Check className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                      1 chu in hoa
                    </div>
                    <div className={cn(
                      'flex items-center gap-2',
                      passwordValidation.hasNumber ? 'text-green-600' : 'text-muted-foreground'
                    )}>
                      {passwordValidation.hasNumber ? <Check className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                      1 so
                    </div>
                    <div className={cn(
                      'flex items-center gap-2',
                      passwordValidation.hasSpecial ? 'text-green-600' : 'text-muted-foreground'
                    )}>
                      {passwordValidation.hasSpecial ? <Check className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                      1 ky tu dac biet
                    </div>
                  </div>
                  {registerData.confirmPassword && !passwordsMatch && (
                    <p className="text-destructive text-sm flex items-center gap-2 mt-2">
                      <AlertCircle className="h-4 w-4" />
                      Mat khau xac nhan khong khop
                    </p>
                  )}
                </div>

                <div className="flex items-start gap-2">
                  <input type="checkbox" className="rounded border-border mt-1" required />
                  <span className="text-sm text-muted-foreground">
                    Toi dong y voi{' '}
                    <a href="#" className="text-primary hover:underline">Dieu khoan su dung</a>
                    {' '}va{' '}
                    <a href="#" className="text-primary hover:underline">Chinh sach bao mat</a>
                  </span>
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  disabled={!isPasswordValid || !passwordsMatch}
                >
                  Dang ky
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
