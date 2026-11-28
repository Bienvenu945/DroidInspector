# Droid Inspector X Proguard / R8 Rules
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod

# Room Database & Entities
-keep class * extends androidx.room.RoomDatabase { *; }
-keep class com.droidinspector.data.local.db.** { *; }
-keepclassmembers class * {
    @androidx.room.* <methods>;
}

# Hilt / ViewModels / Domain Models
-keep class com.droidinspector.domain.model.** { *; }
-keep class dagger.hilt.** { *; }
-keep class javax.inject.** { *; }

-dontwarn com.google.errorprone.annotations.**
-dontwarn javax.annotation.**
