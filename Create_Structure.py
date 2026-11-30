
from pathlib import Path
import json

# Project root: folder containing this Python script
ROOT = Path(__file__).resolve().parent

# All folders to create
folders = [
    "frontend/public/images",
    "frontend/public/icons",
    "frontend/src/assets",

    "frontend/src/components/common",
    "frontend/src/components/layout",
    "frontend/src/components/accessibility",

    "frontend/src/pages/public",
    "frontend/src/pages/auth",
    "frontend/src/pages/citizen",
    "frontend/src/pages/officer",
    "frontend/src/pages/admin",

    "frontend/src/services",
    "frontend/src/context",
    "frontend/src/hooks",
    "frontend/src/routes",
    "frontend/src/types",
    "frontend/src/utils",

    "backend/src/config",
    "backend/src/models",
    "backend/src/controllers",
    "backend/src/routes",
    "backend/src/middleware",
    "backend/src/services",
    "backend/src/utils",
    "backend/src/seed",

    "backend/uploads",
]

# All files to create
files = [
    # Frontend components
    "frontend/src/components/common/Navbar.tsx",
    "frontend/src/components/common/Footer.tsx",
    "frontend/src/components/common/Loader.tsx",
    "frontend/src/components/common/ProtectedRoute.tsx",

    "frontend/src/components/layout/CitizenLayout.tsx",
    "frontend/src/components/layout/OfficerLayout.tsx",
    "frontend/src/components/layout/AdminLayout.tsx",

    "frontend/src/components/accessibility/VoiceAssistant.tsx",
    "frontend/src/components/accessibility/VoiceControls.tsx",
    "frontend/src/components/accessibility/ScreenReader.tsx",

    # Public pages
    "frontend/src/pages/public/LandingPage.tsx",
    "frontend/src/pages/public/NotFound.tsx",

    # Authentication
    "frontend/src/pages/auth/CitizenLogin.tsx",
    "frontend/src/pages/auth/CitizenRegister.tsx",
    "frontend/src/pages/auth/OfficerLogin.tsx",
    "frontend/src/pages/auth/OfficerRegister.tsx",
    "frontend/src/pages/auth/ForgotPassword.tsx",
    "frontend/src/pages/auth/OTPVerification.tsx",

    # Citizen pages
    "frontend/src/pages/citizen/Dashboard.tsx",
    "frontend/src/pages/citizen/Profile.tsx",
    "frontend/src/pages/citizen/Services.tsx",
    "frontend/src/pages/citizen/ApplicationForm.tsx",
    "frontend/src/pages/citizen/MyApplications.tsx",
    "frontend/src/pages/citizen/ApplicationDetails.tsx",
    "frontend/src/pages/citizen/PendingApplications.tsx",
    "frontend/src/pages/citizen/Documents.tsx",
    "frontend/src/pages/citizen/Notifications.tsx",
    "frontend/src/pages/citizen/Settings.tsx",

    # Officer pages
    "frontend/src/pages/officer/Dashboard.tsx",
    "frontend/src/pages/officer/Profile.tsx",
    "frontend/src/pages/officer/AssignedApplications.tsx",
    "frontend/src/pages/officer/ApplicationReview.tsx",
    "frontend/src/pages/officer/PendingApplications.tsx",
    "frontend/src/pages/officer/ApprovedApplications.tsx",
    "frontend/src/pages/officer/RejectedApplications.tsx",
    "frontend/src/pages/officer/Notifications.tsx",
    "frontend/src/pages/officer/Settings.tsx",

    # Admin pages
    "frontend/src/pages/admin/Dashboard.tsx",
    "frontend/src/pages/admin/ManageCitizens.tsx",
    "frontend/src/pages/admin/OfficerVerification.tsx",
    "frontend/src/pages/admin/ManageOfficers.tsx",
    "frontend/src/pages/admin/ManageDepartments.tsx",
    "frontend/src/pages/admin/ManageServices.tsx",
    "frontend/src/pages/admin/ApplicationMonitoring.tsx",
    "frontend/src/pages/admin/Reports.tsx",
    "frontend/src/pages/admin/AuditLogs.tsx",

    # Frontend services
    "frontend/src/services/api.ts",
    "frontend/src/services/authService.ts",
    "frontend/src/services/applicationService.ts",
    "frontend/src/services/documentService.ts",
    "frontend/src/services/notificationService.ts",

    # Context
    "frontend/src/context/AuthContext.tsx",
    "frontend/src/context/VoiceContext.tsx",

    # Hooks
    "frontend/src/hooks/useAuth.ts",
    "frontend/src/hooks/useVoice.ts",

    # Routes
    "frontend/src/routes/AppRoutes.tsx",

    # Types
    "frontend/src/types/user.ts",
    "frontend/src/types/application.ts",

    # Utilities
    "frontend/src/utils/validators.ts",
    "frontend/src/utils/formatters.ts",

    # Backend config
    "backend/src/config/database.ts",
    "backend/src/config/cloudStorage.ts",

    # Backend models
    "backend/src/models/User.ts",
    "backend/src/models/Officer.ts",
    "backend/src/models/Application.ts",
    "backend/src/models/Service.ts",
    "backend/src/models/Document.ts",
    "backend/src/models/Notification.ts",
    "backend/src/models/AuditLog.ts",

    # Controllers
    "backend/src/controllers/authController.ts",
    "backend/src/controllers/citizenController.ts",
    "backend/src/controllers/officerController.ts",
    "backend/src/controllers/adminController.ts",
    "backend/src/controllers/applicationController.ts",
    "backend/src/controllers/serviceController.ts",
    "backend/src/controllers/documentController.ts",

    # Backend routes
    "backend/src/routes/authRoutes.ts",
    "backend/src/routes/citizenRoutes.ts",
    "backend/src/routes/officerRoutes.ts",
    "backend/src/routes/adminRoutes.ts",
    "backend/src/routes/applicationRoutes.ts",
    "backend/src/routes/serviceRoutes.ts",
    "backend/src/routes/documentRoutes.ts",

    # Middleware
    "backend/src/middleware/authMiddleware.ts",
    "backend/src/middleware/roleMiddleware.ts",
    "backend/src/middleware/uploadMiddleware.ts",
    "backend/src/middleware/errorMiddleware.ts",
    "backend/src/middleware/validationMiddleware.ts",

    # Backend services
    "backend/src/services/otpService.ts",
    "backend/src/services/emailService.ts",
    "backend/src/services/applicationService.ts",
    "backend/src/services/officerVerificationService.ts",

    # Backend utilities
    "backend/src/utils/generateToken.ts",
    "backend/src/utils/generateApplicationId.ts",

    # Demo data
    "backend/src/seed/demoOfficers.ts",
    "backend/src/seed/departments.ts",
    "backend/src/seed/services.ts",

    # Backend entry files
    "backend/src/app.ts",
    "backend/src/server.ts",

    # Environment files
    "frontend/.env",
    "backend/.env",

    # Root files
    "README.md",
    ".gitignore",
]

# Create folders
for folder in folders:
    (ROOT / folder).mkdir(parents=True, exist_ok=True)

# Create empty files without overwriting existing files
for file in files:
    path = ROOT / file
    path.parent.mkdir(parents=True, exist_ok=True)

    if not path.exists():
        path.touch()

# Create a valid backend package.json
backend_package = ROOT / "backend/package.json"

if backend_package.stat().st_size == 0:
    backend_package.write_text(
        json.dumps({
            "name": "kural-backend",
            "version": "1.0.0",
            "private": True,
            "scripts": {
                "dev": "tsx watch src/server.ts",
                "build": "tsc",
                "start": "node dist/server.js"
            }
        }, indent=2),
        encoding="utf-8"
    )

# Add basic ignore rules if .gitignore is empty
gitignore = ROOT / ".gitignore"

if gitignore.stat().st_size == 0:
    gitignore.write_text(
        "node_modules/\n"
        "dist/\n"
        ".env\n"
        "uploads/*\n"
        "!uploads/.gitkeep\n"
        "*.log\n",
        encoding="utf-8"
    )

print("\n================================")
print(" KURAL PROJECT STRUCTURE READY!")
print("================================")
print(f"Project location: {ROOT}")
print(f"Folders created: {len(folders)}")
print(f"Files checked: {len(files)}")
print("\nExisting files were preserved.")
