import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val keystorePropsFile = rootProject.file("keystore/keystore.properties")
val keystoreProps = Properties().apply {
    if (keystorePropsFile.exists()) {
        keystorePropsFile.inputStream().use { load(it) }
    }
}

android {
    namespace = "com.kuranrehberi.app"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.kuranrehberi.app"
        minSdk = 21
        targetSdk = 34
        versionCode = 50
        versionName = "2.2.0"
    }

    flavorDimensions += "edition"
    productFlavors {
        create("play") {
            dimension = "edition"
            applicationId = "com.kuranrehberi.app"
            resValue("string", "app_name", "Kur\\'an Rehberi")
        }
        create("personal") {
            dimension = "edition"
            applicationId = "com.kuranrehberi.admin"
            resValue("string", "app_name", "Kur\\'an Rehberi Admin")
        }
    }

    signingConfigs {
        create("release") {
            if (keystorePropsFile.exists()) {
                storeFile = rootProject.file(keystoreProps.getProperty("storeFile"))
                storePassword = keystoreProps.getProperty("storePassword")
                keyAlias = keystoreProps.getProperty("keyAlias")
                keyPassword = keystoreProps.getProperty("keyPassword")
                enableV1Signing = true
                enableV2Signing = true
            }
        }
    }

    buildTypes {
        release {
            isDebuggable = false
            isMinifyEnabled = true
            isShrinkResources = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            signingConfig = if (keystorePropsFile.exists()) {
                signingConfigs.getByName("release")
            } else {
                signingConfigs.getByName("debug")
            }
        }
        debug {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    // Saf Android SDK + Kotlin: sıfır şişkin paket, anında açılış
}
